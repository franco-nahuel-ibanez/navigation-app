import CustomButton from "@/components/shared/CustomButton";
import { DrawerActions } from "@react-navigation/native";
import { Link, router, useNavigation } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {

  const navigation = useNavigation()

  const onToggleDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer)
  }

  return (
    <SafeAreaView >
      <View className="mx-2.5">
        <Text className="text-4xl font-work-black text-primary">Home</Text>
        <CustomButton
          onPress={() => router.push("/products")}
          className="mb-2"
        >
          Productos
        </CustomButton>

        <CustomButton
          onPress={() => router.push("/profile")}
          color="secondary"
          className="mb-2"
        >
          Profile
        </CustomButton>


        <CustomButton
          onPress={() => router.push("/settings")}
          className="mb-2"
          color="tertiary"
        >
          Ajustes
        </CustomButton>


        <Link href={"/products"} asChild>
          <CustomButton
            //onPress={() => router.push("/products")}
            className="mb-2"
            variant="text-ondly"
          >
            Productos
          </CustomButton>

        </Link>

        <CustomButton onPress={onToggleDrawer}>Abri menu</CustomButton>
      </View>

    </SafeAreaView>
  )
}

export default Home