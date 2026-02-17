import CustomButton from "@/components/shared/CustomButton";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView >
      <View className="mx-2.5">
        <Text className="text-4xl font-work-black text-primary">Home</Text>
        <CustomButton
          onPress={() => router.push("/tabs/(stack)/products")}
          className="mb-2"
        >
          Productos
        </CustomButton>

        <CustomButton
          onPress={() => router.push("/tabs/(stack)/profile")}
          color="secondary"
          className="mb-2"
        >
          Profile
        </CustomButton>


        <CustomButton
          onPress={() => router.push("/tabs/(stack)/settings")}
          className="mb-2"
          color="tertiary"
        >
          Ajustes
        </CustomButton>

        <CustomButton
          onPress={() => router.push("/tabs/(stack)/products")}
          className="mb-2"
          variant="text-ondly"
        >
          Productos
        </CustomButton>
      </View>

    </SafeAreaView>
  )
}

export default Home