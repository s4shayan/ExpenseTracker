import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Text, View, TextInput, StyleSheet, Button, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Register = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [id, setId] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [types, setTypes] = useState('income'); // Default to 'income'

  useEffect(() => {
    if (types === 'income' && route.params && route.params.incomes) {
      const { incomes } = route.params;
      setId(incomes.id);
      setDescription(incomes.description);
      setAmount(incomes.amount);
      setDate(incomes.date);
      setTypes('income');
    }
  }, [route.params]);

  const handleAdd = () => {
    const record = {
      description,
      amount,
      date,
      types,
    };

    fetch('http://192.168.18.80:8000/Balance', { // Adjust the URL as needed
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })
      .then(response => response.json())
      .then(data => {
        Alert.alert('Success', 'Record Added Successfully');
        clearForm();
      })
      .catch(error => {
        Alert.alert('Error', 'Failed to add the record');
      });
  };

  const handleUpdate = () => {
    const record = {
      id,
      description,
      amount,
      date,
      types,
    };

    fetch('http://192.168.18.80:8000/Balance', { // Adjust the URL as needed
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(record),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Error' + response.statusText);
        }
        return response.json();
      })
      .then(data => {
        Alert.alert('Success', 'Record Updated Successfully');
        navigation.navigate('Income');
      })
      .catch(error => {
        Alert.alert('Error', 'Failed to Update the record');
      });
  };

  const handleDelete = () => {
    fetch(`http://192.168.18.80:8000/Balance/${id}`, { // Adjust the URL as needed
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Error' + response.statusText);
        }
        Alert.alert('Success', 'Record Deleted Successfully');
        clearForm();
        navigation.navigate('Income'); // Navigate to the Income screen or any other screen after deletion
      })
      .catch(error => {
        Alert.alert('Error', 'Failed to Delete the record');
      });
  };

  const clearForm = () => {
    setId('');
    setDescription('');
    setAmount('');
    setDate('');
    setTypes('income'); // Reset to default
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{id ? "Update Record" : "Add Record"}</Text>
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
      />
      <View style={styles.radioContainer}>
        <Button title="Income" onPress={() => setTypes('income')} />
        <Text> </Text>
        <Button title="Expense" onPress={() => setTypes('expense')} />
      </View>
      <Text></Text>
      <Button title={id ? "Update Record" : "Add Record"} onPress={id ? handleUpdate : handleAdd} />
      <Text></Text>
      {id && (
        <>
          <Button title='Delete Record' onPress={handleDelete} />
          <Text></Text>
          <Button title='Clear' onPress={clearForm} />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16
  },
  title: {
    fontSize: 28,
    color: 'blue',
    fontWeight: 'bold',
    marginBottom: 20
  },
  input: {
    height: 40,
    width: '100%',
    borderColor: 'black',
    borderWidth: 4,
    fontSize: 19,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  radioContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  }
});

export default Register;
