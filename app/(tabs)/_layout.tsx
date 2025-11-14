import TabComponent from "@/components/TabComponent";
import { Icons } from "@/constants/constants";
import { Tabs } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderRadius: 45,
          marginHorizontal: 15,
          marginBottom: 36,
          height: 50,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#fc9043"
        },

        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center"
        }
      }}


    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabComponent
                focused={focused}
                title="Home"
                iconImage={Icons.home}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="Search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabComponent
                focused={focused}
                title="Search"
                iconImage={Icons.search}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="Favorite"
        options={{
          title: "Favorite",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabComponent
                focused={focused}
                title="Favorite"
                iconImage={Icons.favorite}
              />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabComponent
                focused={focused}
                title="Profile"
                iconImage={Icons.profile}
              />
            </>
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;
