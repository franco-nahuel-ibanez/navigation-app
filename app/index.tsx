import { Redirect } from "expo-router"

const App = () => {

  //return <Redirect href={"/home"} />
  //return <Redirect href={"/tabs/home"} />
  return <Redirect href={"/drawer"} />
  {/*
  return (
    <SafeAreaView >
      <View className="mt-6 mx-2.5">
        <Text className="text-5xl text-secondary" style={{ fontFamily: "WorkSans-Black" }}>Hola Mundo!</Text>
        <Text className="text-4xl font-work-black text-primary">Hola Mundo!</Text>
        <Text className="text-3xl font-work-light">APP</Text>

        <Link href={"/products"}>Productos</Link>
      </View>

    </SafeAreaView>
  )
    */}
}

export default App