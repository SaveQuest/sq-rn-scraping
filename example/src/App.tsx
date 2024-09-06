import { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import { KBPayClient, Telecom } from "sq-rn-scraping"
import { QueryDate, QueryRange } from '../../src/models';

export default function App() {
  const [client,] = useState(() => new KBPayClient())
  const [code, setCode] = useState("")

  const regData = {
    name: "박서혁",
    rrn: "0702243",
    phoneNo: "010-7100-2394",
    telecom: Telecom.SKT
  }

  const step1 = async () => {
    await client.registerPINStep1(regData)
  }

  const step2 = async () => {
    console.log("code", code)
    await client.registerPINStep2(code, regData)
  }

  const step3 = async () => {
    await client.registerPINStep3()
    console.log(client.serialize())
  }

  const login = async () => {
    await client.login()
  }

  const serialize = async () => {
    console.log(client.serialize())
  }

  const fetchTx = async () => {
    console.log(await client.fetchTxList(
      new QueryRange(
        new QueryDate(2024, 8, 1),
        new QueryDate(2024, 9, 1),
      )
    ))
  }

  return (
    <View style={styles.container}>
      <Button title='Reg STEP1' onPress={step1}></Button>
      <TextInput placeholder="CODE" onChangeText={(txt) => setCode(txt)} value={code} />
      <Button title='Reg STEP2' onPress={step2}></Button>
      <Button title='Reg STEP3' onPress={step3}></Button>
      <Button title='Serialize' onPress={serialize}></Button>

      <Button title='login' onPress={login}></Button>

      <Button title='fetchTx' onPress={fetchTx}></Button>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    backgroundColor: '#fff',
  },
});
