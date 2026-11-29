import { useProject } from "@/lib/ProjectContext";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Screen from "../components/Screen";
import ScreenTitle from "../components/ScreenTitle";


export default function Index() {

  // Router used in place of <Link> this allows from params
  const router = useRouter();
  const [projectCode, setProjectCode] = useState('');
  const [error, setError] = useState('');
  const { join: joinWithCode, nickname, setNickname } = useProject();


  const join = async () => {
    try {
      const { project, error: joinError } = await joinWithCode(projectCode);

      if (joinError || !project) {
        console.log("joinProject failed:", joinError);
        setError("Oops it looks like that is the wrong project code!"); 
        return;
      }
      router.push({pathname: '/project_dscr', params: { projectId: String(project.id)}} as any);

    } catch (err) {
      console.log("joinProject failed:", err)
    }
  };

  return (
    <Screen>
      <ScreenTitle>Citizen Science Jr</ScreenTitle>
      <View style={styles.inputGroup}>
      <Text style={styles.label}>Nickname</Text>
      <TextInput 
      style={styles.input}
      placeholder=""
      maxLength={30}
      value={nickname}
      onChangeText={setNickname}
      />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Project Code</Text>
        <TextInput
        style={styles.input}
        placeholder=""
        onChangeText={(t) => {
          setProjectCode(t);
          if (error) setError('');
        }}
        value={projectCode}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
      
      <Pressable style={styles.button} onPress={join}>
      
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
      </Screen>

)};


const styles = StyleSheet.create({
inputGroup: {
  width: 200,
  alignSelf: "center",
  alignItems: "flex-start",
  marginTop: 20,
},
  input: {
    width: "100%",
    marginTop: 4,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#EFEFD0",
  },
  button: {
    alignSelf: "center",
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    backgroundColor: "#81B29A",
  },
  label:{
    fontSize: 16,
    fontFamily: 'PlaypenSan-SemiBold',
    color: '#CCCCCC',
    textAlign: 'center',

    },
    buttonText: {
      color: '#CCCCCC',
      fontFamily: 'PlaypenSans-Bold',
    },

    error: {
      color: "#E07A5F",
      fontSize: 14,
      marginTop: 6,
  }
});