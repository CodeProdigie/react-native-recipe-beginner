import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, Text, View } from "react-native";

interface TabsInterface {
  title: string,
  focused: any,
  iconImage: any
}

const TabComponent = ({ focused, title, iconImage }: TabsInterface) => {
  return (
    (focused ?
      <LinearGradient 
        colors={["#fc9043", "#fc9043"]}
        className="flex flex-row  w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden gap-2"
      >
        <Image source={iconImage} tintColor="#151312" className="size-5 ml-2" />
        <Text className="text-xl text-white font-normal">{title}</Text>
      </LinearGradient>
      :
      <View className="flex flex-row  w-full flex-1 min-w-[112px] min-h-14 mt-4 justify-center items-center rounded-full overflow-hidden gap-2">
        <Image source={iconImage} tintColor="#151312" className="size-5" />
        <Text className={focused ? "text-base text-slate-600 font-normal" : "hidden"}>{title}</Text>
      </View>)
  );
};

export default TabComponent;
