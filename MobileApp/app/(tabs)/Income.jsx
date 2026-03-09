import { useEffect, useState,useCallback } from "react";
import { useFocusEffect} from "expo-router";
import { FlatList, Text, View, StyleSheet, TextInput, Button,TouchableOpacity,Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";


const Income = () => {
    const [incomes, setIncomes] = useState([]);
    const [asc, setAsc] = useState(true);
    const [descriptionFilter, setDescriptionFilter] = useState("");
    const [allIncomes, setAllIncomes] = useState([]);
    const navigation=useNavigation();
    const types='income'

    const refeshList=()=>
        {
            fetch('http://192.168.18.80:8000/Balance',{
                method:'GET'
            })
            .then(response=>response.json())
            .then(data=>{
                setIncomes(data.incomes || []);
                setAllIncomes(data.incomes || []);
        })
            .catch(error=>console.error("Error Fetching Data",error));
        };
      
        useEffect(()=>{
            refeshList();
      
        },[]);
      
        useFocusEffect(
            useCallback(()=>{
                refeshList();
            },[])
        );
      
    const sortIncomes = (prop) => {
        const sortedData = [...incomes].sort((a, b) => {
            if (asc) {
                return a[prop] > b[prop] ? 1 : -1;
            } else {
                return b[prop] > a[prop] ? 1 : -1;
            }
        });

        setIncomes(sortedData);
        setAsc(!asc);
    };

    const filterIncomes = () => {
        const filteredData = allIncomes.filter(
            (ele) =>
                ele.description.toLowerCase().includes(descriptionFilter.trim().toLowerCase())
        );
        setIncomes(filteredData);
    };

    const clearFilter = () => {
        setDescriptionFilter("");
        setIncomes(allIncomes);
    };
    
    const handleDelete = (id) => {
        Alert.alert(
          'Delete Confirmation',
          'Are you sure you want to delete this record?',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () => {
                fetch(`http://192.168.18.80:8000/Balance/delete/${id}/${types}`, { // Adjust the URL as needed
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
                    refeshList();
                  })
                  .catch(error => {
                    Alert.alert('Error', 'Failed to Delete the record');
                  });
              },
            },
          ],
          { cancelable: true }
        );
      };
      
    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <Text style={styles.headercell}
            onPress={()=>navigation.navigate('Register',{incomes:item})}> {item.id} </Text>
            <Text style={styles.cell}> {item.description} </Text>
            <Text style={styles.cell}> {item.amount} </Text>
            <Text style={styles.cell}> {item.date} </Text>
            <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteButton}>X</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>Income Records</Text>
            <View style={styles.headerRow}>
                <TextInput
                    style={styles.cell}
                    placeholder="Search by Description"
                    value={descriptionFilter}
                    onChangeText={(text) => setDescriptionFilter(text)}
                />
                <Button title="Filter" onPress={filterIncomes} />
                <Button title="Clear" onPress={clearFilter} />
            </View>
            <FlatList
                data={incomes}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListHeaderComponent={() => (
                    <View style={styles.headerRow}>
                        <Text onPress={() => sortIncomes('id')} style={styles.headercell}>Id</Text>
                        <Text onPress={() => sortIncomes('description')} style={styles.headercell}>Description</Text>
                        <Text onPress={() => sortIncomes('amount')} style={styles.headercell}>Amount</Text>
                        <Text onPress={() => sortIncomes('date')} style={styles.headercell}>Date</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    headerRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        paddingBottom: 10,
    },
    headercell: {
        flex: 1,
        fontWeight: 'bold',
        color:'blue'
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 0.5,
        padding: 5,
    },
    cell: {
        flex: 1,
    },
    deleteButton: {
        color: 'red',
        fontWeight: 'bold',
        paddingHorizontal: 5,
        backgroundColor: '#f8f9fa',     
     },
});

export default Income;
