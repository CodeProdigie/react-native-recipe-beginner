import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";


const App = () => {
  const router = useRouter();
  return (
    <View className="flex-1">
      <LinearGradient
        colors={["#ffe6d1", "#fff5ee"]} // orange-300 → orange-200
        className="flex-1 items-center justify-around"
      >
        <View className="items-center mt-10">
          <Text className="text-[65px] py-5 px-[20px] rounded-full bg-[#fc9043] text-center">
            <Image
              source={require("@/assets/logo.png")}
              className="size-10 mix-blend-darken"
            />
          </Text>

          <Text className="py-3 text-4xl font-semibold">CookEasy Today</Text>
          <Text className="text-xl">Your culinary journey starts here</Text>
        </View>
        <View className="flex-col gap-2">
          <TouchableOpacity className="flex-row items-center p-5 bg-white rounded-lg w-11/12">
            <View className="w-16 h-16 bg-[#ffba59] rounded-xl items-center justify-center mr-4">
              <FontAwesome name="star" size={30} color="white" />
            </View>
            <View className="flex-1 flex-col gap-2">
              <Text className="text-2xl font-semibold">Premium Recipes</Text>
              <Text className="text-[#6f6f6f]">
                Discover thousands of chef-curated recipes
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-5 bg-white rounded-lg w-11/12">
            <View className="w-16 h-16 bg-[#ffba59] rounded-xl items-center justify-center mr-4">
              <FontAwesome name="user" size={30} color="white" />
            </View>
            <View className="flex-1 flex-col gap-2">
              <Text className="text-2xl font-semibold">Community</Text>
              <Text className="text-[#6f6f6f]">
                Share and learn from fellow food lovers
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center p-5 bg-white rounded-lg w-11/12">
            <View className="w-16 h-16 bg-[#ffba59] rounded-xl items-center justify-center mr-4">
              <FontAwesome name="trophy" size={30} color="white" />
            </View>
            <View className="flex-1 flex-col gap-2">
              <Text className="text-2xl font-semibold">Expert Tips</Text>
              <Text className="text-[#6f6f6f]">
                Pro cooking techniques and secrets
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="bg-[#fc9043] w-11/12 py-4 rounded-2xl items-center self-center mt-4"
          onPress={() => router.push("./(tabs)")}
        >
          <Text className="text-center text-2xl font-semibold text-white">
            Get Started Cooking
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

export default App;
