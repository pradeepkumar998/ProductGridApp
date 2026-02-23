import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TextInput, TouchableOpacity, FlatList } from 'react-native';

const App = () => {

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [search, setSearch] = useState('');
  const [editId,setEditId]=useState(null);

  const [products, setProducts] = useState([
    { id: '1', name: 'Shoes', price: '2300' },
    { id: '2', name: 'TShirts', price: '1100' }
  ]);

  const addProducts = () => {
    if (name === '' || price === '') {
      Alert.alert("Error", "Please Fill All Fields!");
      return;
    }
    if(editId){
      const updatedata = products.map(item=>item.id===editId ? {...item,name,price}:item);
      setProducts(updatedata);
      setEditId(null);
    }
    else{
      const newProduct = {
      id: Date.now().toString(),
      name: name,
      price: price,
    };
     setProducts([...products, newProduct]);
    }
    setName('');
    setPrice('');
  };

  const editProduct =(item)=>{
    setName(item.name);
    setPrice(item.price);
    setEditId(item.id)
  };

  const DeleteData=(id)=>{
    let updatedelete = products.filter(item=>item.id!==id);
    setProducts(updatedelete);
  }
  return (
    <View style={{ backgroundColor: '#5c817f', flex: 1 }}>
      <Text style={Styles.headtxt}>Product Grid App</Text>
      <TextInput style={Styles.txtinput} placeholder='Search Product...' value={search} onChangeText={setSearch} />
      <TextInput style={Styles.producttxt} placeholder='Product Name' value={name} onChangeText={setName} />
      <TextInput style={Styles.producttxt} placeholder='Price' value={price} onChangeText={setPrice} keyboardType='numeric' />
      <TouchableOpacity onPress={addProducts}>
        <Text style={Styles.addbtn}>{editId ? "Update Product":"Add Product"}</Text>
      </TouchableOpacity>
      <FlatList
        data={products.filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={({ item }) => (
          <View style={Styles.card}>
            <Text style={Styles.cardText}>{item.name}</Text>
            <Text style={Styles.cardText}>₹ {item.price}</Text>
            <View>
                <TouchableOpacity onPress={()=>editProduct(item)}>
                  <Text style={{color:'green', textAlign:'center', fontSize:20 , fontWeight:'bold' }}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>DeleteData(item.id)}>
                  <Text style={{color:'red', textAlign:'center', fontSize:20 , fontWeight:'bold'}}>Delete</Text>
                </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const Styles = StyleSheet.create({
  headtxt: {
    fontSize: 30,
    textAlign: 'center',
    marginTop: 60,
    padding: 15,
    color: 'white',
    fontWeight: 'bold'
  },
  txtinput: {
    backgroundColor: '#aec7ef',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#306a9c',
    borderRadius: 5,
    margin: 15,
    padding: 10
  },
  producttxt: {
    backgroundColor: '#d6cddf',
    fontSize: 18,
    padding: 10,
    borderWidth: 1,
    borderColor: '#a69ade',
    borderRadius: 5,
    margin: 15,
  },
  addbtn: {
    backgroundColor: '#11537f',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius:8

  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default App;