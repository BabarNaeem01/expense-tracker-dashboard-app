import { registerRootComponent } from "expo";
import Constants from "expo-constants";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const getExpoHost = () => {
  const candidates = [
    Constants.expoConfig?.hostUri,
    Constants.manifest2?.extra?.expoGo?.debuggerHost,
    Constants.manifest?.debuggerHost
  ];

  const hostValue = candidates.find(Boolean) ?? "";
  const host = hostValue.split(":")[0];
  return host || "localhost";
};

const getApiBaseUrl = (port) => {
  const host = getExpoHost();
  return `http://${host}:${port}`;
};

const API_BASE_URL = getApiBaseUrl(4104);

function MainApp() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/transactions`)
      .then((response) => response.json())
      .then((data) => setTransactions(data))
      .catch(() => setTransactions([]));
  }, []);

  const summary = useMemo(
    () =>
      transactions.reduce(
        (accumulator, item) => {
          const amount = Number(item.amount);
          if (item.type === "income") {
            accumulator.income += amount;
          } else {
            accumulator.expenses += amount;
          }
          accumulator.balance = accumulator.income - accumulator.expenses;
          return accumulator;
        },
        { income: 0, expenses: 0, balance: 0 }
      ),
    [transactions]
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Expense Tracker</Text>
        <View style={styles.summary}>
          <Text style={styles.line}>Income: ${summary.income.toFixed(2)}</Text>
          <Text style={styles.line}>Expenses: ${summary.expenses.toFixed(2)}</Text>
          <Text style={styles.balance}>Balance: ${summary.balance.toFixed(2)}</Text>
        </View>
        <FlatList
          data={transactions}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.amount}>${Number(item.amount).toFixed(2)}</Text>
              <Text>{item.category}</Text>
              <Text>{item.date}</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0fdf4" },
  title: { fontSize: 28, fontWeight: "700", color: "#166534", padding: 20 },
  summary: { backgroundColor: "#ffffff", borderRadius: 18, padding: 18, marginHorizontal: 20, marginBottom: 16 },
  line: { fontSize: 16, color: "#14532d", marginBottom: 6 },
  balance: { fontSize: 20, fontWeight: "700", color: "#15803d", marginTop: 4 },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  card: { backgroundColor: "#ffffff", borderRadius: 16, padding: 16, marginBottom: 12 },
  amount: { fontSize: 18, fontWeight: "700", marginBottom: 6 }
});

registerRootComponent(MainApp);

export default MainApp;
