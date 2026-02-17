import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  return (
    <SafeAreaView >
      <View className="mt-6 mx-2.5">
        <Text className="text-4xl font-work-black text-primary">Profile</Text>
      </View>

    </SafeAreaView>
  )
}

export default Profile