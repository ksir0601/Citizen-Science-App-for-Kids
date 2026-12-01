import { FormDataProvider } from "@/app/context/FormConext";
import { ProjectProvider } from "@/lib/ProjectContext";
import { Stack } from "expo-router";
import AppBanner from "../components/appBanner";

export default function RootLayout() {
  return (
  <ProjectProvider>
    <FormDataProvider>
      <Stack screenOptions={{ header: () => <AppBanner />}}>
        <Stack.Screen name="index" />
        <Stack.Screen name="project_dscr" />
        <Stack.Screen name="field_id" />
        <Stack.Screen name="review" />
      </Stack>
    </FormDataProvider>
  </ProjectProvider>
  );
}
