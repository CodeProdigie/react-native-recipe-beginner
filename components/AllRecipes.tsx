import { meals } from '@/constants/constants'
import { BlurView } from 'expo-blur'
import { useRouter } from 'expo-router'
import React from 'react'
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'

const AllRecipes = () => {

    const route = useRouter()
    return (
        <FlatList
            data={meals}
            renderItem={({ item }) => (
                <TouchableOpacity className="w-full rounded-2xl shadow shadow-gray-800 bg-white overflow-hidden relative mb-5"
                    onPress={() => route.push(`../Details/${item.id}`)}>
                    {/* Image */}
                    <Image
                        source={item.image}
                        className="w-full h-52 object-cover"

                    />

                    {/* Content */}
                    <View className="p-4">
                        <Text className="font-semibold text-xl mb-2">
                            {item.name}
                        </Text>

                        <View className="flex-row items-center justify-between">
                            {/* Left Side */}
                            <View className="flex-row items-center space-x-4">
                                <Text className="text-gray-600">🕛 {item.duration}</Text>
                                <Text className="text-gray-600">⭐ {item.rating}</Text>
                            </View>

                            {/* Right Side */}
                            <Text className="text-orange-500 font-semibold text-lg">
                                {item.difficulty}
                            </Text>
                        </View>
                    </View>

                    {/* category type */}
                    <BlurView intensity={75} tint="dark" className="absolute top-1/2 left-5 z-50 rounded-xl overflow-hidden">
                        <Text className="text-white text-xl px-5 py-2">{item.category}</Text>
                    </BlurView>
                </TouchableOpacity>

            )}
            keyExtractor={(item) => item.id?.toString() || item.name}
            scrollEnabled={false}
            nestedScrollEnabled={true} />
    )
}

export default AllRecipes