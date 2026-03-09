import React, { useEffect, useState, useCallback } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // Import useFocusEffect

const NetBalance = () => {
  const [netBalance, setNetBalance] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);   // State for total income
  const [totalExpense, setTotalExpense] = useState(0);

  // Function to fetch the net balance
  const fetchNetBalance = () => {
    fetch('http://192.168.18.80:8000/Balance', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log("Fetched net balance data:", data);
        // Ensure net_balance is treated as a number
        const income = parseFloat(data['tot_income']);
        const expense = parseFloat(data['tot_expense']);        
        const balance = parseFloat(data['Net-Balance'].net_balance);
        

        setTotalIncome(income);
        setTotalExpense(expense);
        setNetBalance(balance);
        
      })
      .catch(error => console.error("Error fetching net balance:", error));
  };

  useEffect(() => {
    fetchNetBalance();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchNetBalance();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Total Income:</Text>
      <Text style={styles.balance}>${totalIncome.toFixed(2)}</Text>
      <Text style={styles.label}>Total Expense:</Text>
      <Text style={styles.balance}>${totalExpense.toFixed(2)}</Text>
      <Text style={styles.labelB}>Net Balance:</Text>
      <Text style={styles.balanceB}>${netBalance.toFixed(2)}</Text>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    borderWidth: 4,        // Add this line to set the width of the outline
    borderColor: 'blue',  // Add this line to set the color of the outline
    borderRadius: 16,      // Optional: Add this line to round the corners of the outline
  },
  
  label: {

    fontSize: 25,
    fontWeight: 'bold',
    color:'blue'
  },
  
  labelB: {

    fontSize: 45,
    fontWeight: 'bold',
    color:'blue'
  },
  
  balance: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'green',
  },

  balanceB: {
    fontSize: 35,
    fontWeight: 'bold',
    color: 'green',
  },
});

export default NetBalance;
