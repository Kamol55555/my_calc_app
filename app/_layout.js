import { Stack } from 'expo-router';

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: 'white',
                },
                headerTintColor: 'Black',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                headerTitleAlign: 'center',

            }}>
            <Stack.Screen name="index" options={{ title: 'CALCULATOR' }} />
        </Stack>
    );
}