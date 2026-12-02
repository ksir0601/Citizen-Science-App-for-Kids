// =====================================================================================
// Citation: As of 11/30/2026 Portions of this code were generated with the help of Claude. 
// The GenAi interaction lead to the solution regarding dynamic page generation.
// File Owner: Thomas
//=======================================================================================

import NavBar from "@/components/NavBar";
import Screen from "@/components/Screen";
import QuestionInput from "@/components/Switch";
import { useProject } from "@/lib/ProjectContext";
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDraftAnswer } from "./hooks/useDraftAnswer";
import { useMemo } from "react";


export default function Field_id() {
    console.log("FROM FIELD_ID")
    const { projectId, index } = useLocalSearchParams<{ projectId: string; index: string; }>();
    
    const { project, questions } = useProject();

    const projectQuestions = useMemo(
        () => 
        questions
        .filter((q) => q.project_id === projectId)
        .sort((a, b) => a.position - b.position),
    [questions, projectId]  
    );

    const i = Number(index ?? 0);
    const question = projectQuestions[i];

    if (!question) {
        return (
            <Screen>
                <NavBar />
                <Text> No Questions for this project.</Text>
            </Screen>
        )
    };
    return (
    <QuestionStep 
        key={question.id}
        question={question}
        projectName={project?.name}
        projectId={projectId}
        index={i}
        total={projectQuestions.length}

    />
    );

};

    function QuestionStep({question, projectName, projectId, index, total}: any) {
        
        const {draft, setDraft, commit} = useDraftAnswer(question.id)
        
        const isFirst = index === 0;
        const isLast = index === total - 1;

        const Next = () => {
            commit();
            if(isLast) {
                router.push({pathname: "/review", params: {projectId}});
            } else {
                router.push({pathname: "/field_id", params: { projectId, index: index + 1} });
            }
        };

    
        const Back = () => {
            commit();
            router.back();
        };
    
return (
        <Screen> 
          <NavBar/>
        <View style={styles.container}>
        <View>
      
        </View>
          <Text style={styles.title}>{projectName}</Text>
        <Text style={styles.proj_desc}>{question.label}</Text>
    
        {question && (
          <QuestionInput
            question={question}
            draft={draft}
            setDraft={setDraft}
            />
        )}
    
        </View>
     <View style={styles.buttonRow}>
        {!isFirst && (
          <Pressable onPress={Back}>
            <Text style={styles.entry}>Back</Text>
          </Pressable>
        )}
        <Pressable onPress={Next}>
          <Text style={styles.entry}>Next</Text>
        </Pressable>
      </View>
</Screen>
);
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    borderRadius: 10,
    margin: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: "PlaypenSan-Bold",
    marginBottom: 10,
    color: '#CCCCCC',
    textAlign: 'center',
    
  },
 
    proj_desc:{
    fontSize: 14,
    fontFamily: 'PlaypenSan-SemiBold',
    paddingTop: 10,
    textAlign: 'center',
    color: '#CCCCCC'
  },
  entry:{
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center',
    fontFamily: "PlaypenSan-Bold",
  },

    buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 40,
  },
  });
