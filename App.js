import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  FlatList,
  Text,
  StyleSheet,
  SectionList,
  ScrollView,
} from "react-native";
import PagerView from "react-native-pager-view";


const App = () => {
  const [input1, setInput1] = useState("");
  const [list1, setList1] = useState([]);
  const [input2, setInput2] = useState("");
  const [list2, setList2] = useState([]);

  return (
    <PagerView style={styles.container} initialPage={0}>
      <View key="1" style={styles.page}>
        <Text style={styles.header}>Screen 1</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter item for Screen 1"
          value={input1}
          onChangeText={setInput1}
        />
        <Button
          title="Add to List"
          onPress={() => {
            // Use trim() to remove whitespace from both ends of a string
            if (input1.trim()) {
              setList1([...list1, { key: input1, id: Date.now().toString() }]);
              setInput1("");
            }          
          }}
        />
        <FlatList
          data={list1}
          renderItem={({ item }) => <Text style={styles.item}>{item.key}</Text>}
          keyExtractor={item => `basicListEntry-${item.id}`}
        />
      </View>

      <View key="2" style={styles.page}>
        <Text style={styles.header}>Screen 2</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter item for Screen 2"
          value={input2}
          onChangeText={setInput2}
        />
        <Button
          title="Add to List"
          onPress={() => {
            if (input2.trim()) {
              setList2([...list2, { key: input2, id: Date.now().toString() }]);
              setInput2("");
            }          
          }}
        />
        <FlatList
          data={list2}
          renderItem={({ item }) => <Text style={styles.item}>{item.key}</Text>}
          keyExtractor={item => `secondListEntry-${item.id}`}
        />
      </View>
    </PagerView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 50,
    textAlign: "center",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  item: {
    padding: 10,
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  page: {
    flex: 1,
    padding: 20,
  },
});


export default App;