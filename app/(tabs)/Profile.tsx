import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Profile = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className='flex1 min-h-screen'>
      <SafeAreaView className='items-center justify-center pb-24'>
        <View className=" bg-orange-400 rounded-full shadow-inner flex items-center justify-center">
          <Image source={require("@/assets/icons/me.jpg")} className="size-24 rounded-full" />
        </View>
        <Text className='my-1 text-2xl font-semibold'>Ngeh Brandon</Text>
        <Text className='text-slate-500 text-base'>Professional Chef</Text>

        <View className='flex flex-row items-center gap-2 my-5 w-full'>
          <TouchableOpacity className='bg-white w-1/3 px-1 py-5 h-[12rem] flex flex-col items-center gap-2 rounded-2xl'>
            <Text className='text-2xl p-2 bg-red-100 rounded-md'>❤️</Text>
            <Text className='text-3xl font-bold'>2</Text>
            <Text className='text-xl font-light'>Favorites</Text>
          </TouchableOpacity>
          <TouchableOpacity className='bg-white w-1/3 px-1 py-5 h-[12rem] flex flex-col items-center gap-2 rounded-2xl'>
            <Text className='text-2xl p-2 bg-red-100 rounded-md'>📖</Text>
            <Text className='text-3xl font-bold'>12</Text>
            <Text className='text-xl font-light'>Recipes Tried</Text>
          </TouchableOpacity>
          <TouchableOpacity className='bg-white w-1/3 px-1 py-5 h-[12rem] flex flex-col items-center gap-2 rounded-2xl'>
            <Text className='text-2xl p-2 bg-red-100 rounded-md'>🏆</Text>
            <Text className='text-3xl font-bold'>5</Text>
            <Text className='text-xl font-light'>Achievements</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activities */}
        <View className='my-3 w-full'>
          <Text className='text-left ml-4 text-2xl font-semibold mb-3'>Recent Activity</Text>

          <View className='w-full flex flex-col gap-2'>
            <View className='w-11/12 bg-white ml-4 py-4 px-4 flex flex-row gap-2 rounded-xl'>
              <Image source={require("@/assets/cake.jpg")} className='size-20 rounded-2xl' />
              <View className='flex-col gap-1'>
                <Text className='font-bold text-xl'>Made Chocolate Cake</Text>
                <Text className='text-slate-500 text-lg'>2 hours ago</Text>
              </View>
            </View>
            <View className='w-11/12 bg-white ml-4 py-4 px-4 flex flex-row gap-2 rounded-xl'>
              <Image source={require("@/assets/Avocado.jpg")} className='size-20 rounded-2xl' />
              <View className='flex-col gap-1'>
                <Text className='font-bold text-xl'>Saved Avocado Toast</Text>
                <Text className='text-slate-500 text-lg'>1 day ago</Text>
              </View>
            </View>
          </View>

          {/* Account Settings */}

          <Text className='text-left ml-4 text-2xl font-semibold mb-3 mt-3'>Account</Text>
          <View className='flex w-full flex-col gap-2'>
            <View className='w-11/12 bg-white ml-4 py-4 px-4 flex flex-row gap-4 rounded-xl items-center'>
              <Text className='text-2xl'>⚙️</Text>
              <Text className='text-black text-xl font-medium'>Settings</Text>
            </View>
            <View className='w-11/12 bg-white ml-4 py-4 px-4 flex flex-row gap-4 rounded-xl items-center'>
              <Text className='text-2xl'>🔔</Text>
              <Text className='text-black text-xl font-medium'>Notifications</Text>
            </View>
            <View className='w-11/12 bg-white ml-4 py-4 px-4 flex flex-row gap-4 rounded-xl items-center'>
              <Text className='text-2xl'>❗</Text>
              <Text className='text-black text-xl font-medium'>Sign Out</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  )
}

export default Profile
