import { use, useState } from "react";
import { Button, Image, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

export function MediaScreen() {
    const [image, setImage] = useState<string | null>(null);

    const handlePickImage = async (useCamera: boolean) => {
        const permission = useCamera
            ? await ImagePicker.requestCameraPermissionsAsync()
            : await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            alert("Permission to access media is required!");
            return;
        }

        const result = useCamera            
            ? await ImagePicker.launchCameraAsync({ allowsEditing: true })
            : await ImagePicker.launchImageLibraryAsync();
        
        if(!result.canceled) {
            setImage(result.assets[0].uri);
        }
    }

    return (
        <View>
            <Button title="Câmera" onPress={() => handlePickImage(true)}></Button>
            <Button title="Galeria" onPress={() => handlePickImage(false)}></Button>
            {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}
        </View>
    )
}