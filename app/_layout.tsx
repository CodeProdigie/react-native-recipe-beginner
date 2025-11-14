import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
    return (
        <Stack screenOptions={{
            statusBarStyle: "dark"
        }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="Details/[id]" options={{ headerShown: false }} />
            <Stack.Screen name="pages" options={{headerShown:false}} />
        </Stack>
    )
} 