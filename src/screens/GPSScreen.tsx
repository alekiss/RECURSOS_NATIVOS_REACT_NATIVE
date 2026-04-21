import { useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import * as Location from "expo-location";

export function GPSScreen() {
    const [coords, setCoords] = useState("");

    const getPosition = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return Alert.alert("Permission to access location was denied");

        const location = await Location.getCurrentPositionAsync({});
        setCoords(`latitude: ${location.coords.latitude}, longitude: ${location.coords.longitude}`);
    }

    return (
        <View>
            <Button title="Get Location" onPress={getPosition} />
            <Text>{coords}</Text>
        </View>
    )
}