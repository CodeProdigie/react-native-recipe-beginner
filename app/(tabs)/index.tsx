import AllRecipes from "@/components/AllRecipes";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const home = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-white flex-1 h-full pb-16"
    >
      <SafeAreaView className="bg-white flex-1 pb-12">
        <LinearGradient
          colors={["#fff5ee", "#ffe6d5"]}
          className="w-full py-8 px-5"
        >
          {/* Header */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="bg-[#fc9043] p-2 rounded-full shadow shadow-gray-300">
                <Image
                  source={require("@/assets/logo.png")}
                  className="w-10 h-10"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-3xl font-extrabold text-gray-800">
                CookEasy
              </Text>
            </View>

            {/* Profile Placeholder (optional) */}
            <View className="w-12 h-12 bg-orange-400 rounded-full shadow-inner flex items-center justify-center">
              <Image source={require("@/assets/icons/me.jpg")} className="size-14 rounded-full" />
            </View>
          </View>
        </LinearGradient>

        {/* Greeting Card */}
        <View className="mx-5 mt-6 p-6 rounded-2xl bg-white shadow shadow-gray-200">
          <Text className="text-gray-800 text-2xl font-bold">
            Good Morning! 👋
          </Text>
          <Text className="text-gray-500 text-lg mt-2">
            What would you like to cook today?
          </Text>
        </View>

        <Text className="p-5 text-xl">Categories</Text>
        <View className="flex-row flex-wrap justify-between px-2">
          <TouchableOpacity className="bg-yellow-400 rounded-xl p-5 flex flex-row items-center w-[48%] mb-2">
            <Text className="text-4xl">🥞</Text>
            <Text className="text-white text-2xl ml-2">Breakfast</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-orange-500 rounded-xl p-5 flex flex-row items-center w-[48%] mb-2">
            <Text className="text-4xl">🍔</Text>
            <Text className="text-white text-2xl ml-2">Italian</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-green-500 rounded-xl p-5 flex flex-row items-center w-[48%] mb-2">
            <Text className="text-4xl">🍝</Text>
            <Text className="text-white text-2xl ml-2">Asian</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-red-400 rounded-xl p-5 flex flex-row items-center w-[48%] mb-2">
            <Text className="text-4xl">🍩</Text>
            <Text className="text-white text-2xl ml-2">Dessert</Text>
          </TouchableOpacity>
        </View>

        {/* Display Recipes */}

        <View className="mx-5 flex flex-row items-center justify-between mt-5">
          <Text className="text-2xl font-semibold">Featured Recipes</Text>
          <Text className="text-red-600">See All</Text>
        </View>
        {/* Display featured */}
        <View className="px-5 mt-5">
          <AllRecipes />
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default home;
