import { meals } from '@/constants/constants'
import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Image, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const RecipeDetails = () => {
    const { id } = useLocalSearchParams()
    const meal = meals.find((m: any) => id == m.id)

    return (
        <SafeAreaView className='flex-1'>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className='relative w-full'>
                    <Image source={meal.image} className=' w-full h-[262px]' />
                    <View className='absolute bottom-[1rem] left-[1rem]'>
                        <Text className='text-white text-4xl font-bold'>{meal.name}</Text>
                        <View className='flex flex-row items-center gap-3'>
                            <Text className='text-white text-xl font-medium'>🕒 {meal.duration}</Text>
                            <Text className='text-white text-xl font-medium'>🏅 {meal.difficulty}</Text>
                            <Text className='text-white text-xl font-medium'>⭐ {meal.rating}</Text>
                        </View>
                    </View>
                </View>

                {/* Quick Stats Cards */}
                <View className='px-4 py-4'>
                    <View className='flex-row justify-between'>
                        <View className='bg-orange-50 border border-orange-200 p-4 rounded-2xl flex-1 mr-2'>
                            <Text className='text-orange-600 text-2xl font-bold'>👥</Text>
                            <Text className='text-orange-800 font-bold text-lg mt-1'>{meal.servings || '4'}</Text>
                            <Text className='text-orange-600 text-sm'>Servings</Text>
                        </View>
                        <View className='bg-red-50 border border-red-200 p-4 rounded-2xl flex-1 mx-1'>
                            <Text className='text-red-600 text-2xl font-bold'>🔥</Text>
                            <Text className='text-red-800 font-bold text-lg mt-1'>{meal.calories || '320'}</Text>
                            <Text className='text-red-600 text-sm'>Calories</Text>
                        </View>
                        <View className='bg-green-50 border border-green-200 p-4 rounded-2xl flex-1 mx-1'>
                            <Text className='text-green-600 text-2xl font-bold'>⏱️</Text>
                            <Text className='text-green-800 font-bold text-lg mt-1'>{meal.prepTime || '10 min'}</Text>
                            <Text className='text-green-600 text-sm'>Prep Time</Text>
                        </View>
                        <View className='bg-blue-50 border border-blue-200 p-4 rounded-2xl flex-1 ml-2'>
                            <Text className='text-blue-600 text-2xl font-bold'>🍳</Text>
                            <Text className='text-blue-800 font-bold text-lg mt-1'>{meal.cookTime || '15 min'}</Text>
                            <Text className='text-blue-600 text-sm'>Cook Time</Text>
                        </View>
                    </View>
                </View>

                {/* Ingredients Section */}
                <View className='px-4 py-4'>
                    <View className='bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-4'>
                        <Text className='text-xl font-bold text-gray-800 mb-4'>🛒 Ingredients List</Text>
                        <View className='space-y-3'>
                            {meal.ingredients && meal.ingredients.length > 0 ? (
                                meal.ingredients.map((ingredient: string, index: number) => (
                                    <View key={index} className='flex-row items-center'>
                                        <View className='w-2 h-2 bg-blue-500 rounded-full mr-3' />
                                        <Text className='flex-1 text-gray-700 text-base font-medium'>
                                            {ingredient}
                                        </Text>
                                    </View>
                                ))
                            ) : (
                                <View className='py-8 items-center'>
                                    <Text className='text-gray-500 text-lg'>🥘</Text>
                                    <Text className='text-gray-500 text-base mt-2'>Ingredients list coming soon!</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </View>

                {/* Nutrition Section */}
                <View className='px-4 py-2'>
                    <View className='bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-4'>
                        <Text className='text-xl font-bold text-gray-800 mb-4'>📊 Nutritional Information</Text>
                        {meal.nutrition ? (
                            <View className='flex-row flex-wrap justify-between'>
                                <View className='bg-purple-50 p-4 rounded-xl w-[48%] mb-3 border border-purple-100'>
                                    <Text className='text-purple-600 text-sm font-medium'>Protein</Text>
                                    <Text className='text-purple-800 text-xl font-bold'>{meal.nutrition.protein || '10g'}</Text>
                                </View>
                                <View className='bg-yellow-50 p-4 rounded-xl w-[48%] mb-3 border border-yellow-100'>
                                    <Text className='text-yellow-600 text-sm font-medium'>Carbs</Text>
                                    <Text className='text-yellow-800 text-xl font-bold'>{meal.nutrition.carbs || '30g'}</Text>
                                </View>
                                <View className='bg-pink-50 p-4 rounded-xl w-[48%] border border-pink-100'>
                                    <Text className='text-pink-600 text-sm font-medium'>Fat</Text>
                                    <Text className='text-pink-800 text-xl font-bold'>{meal.nutrition.fat || '8g'}</Text>
                                </View>
                                <View className='bg-teal-50 p-4 rounded-xl w-[48%] border border-teal-100'>
                                    <Text className='text-teal-600 text-sm font-medium'>Fiber</Text>
                                    <Text className='text-teal-800 text-xl font-bold'>{meal.nutrition.fiber || '5g'}</Text>
                                </View>
                            </View>
                        ) : (
                            <View className='py-8 items-center'>
                                <Text className='text-gray-500 text-lg'>📊</Text>
                                <Text className='text-gray-500 text-base mt-2'>Nutrition info coming soon!</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Tips Section */}
                <View className='px-4 py-2'>
                    <View className='bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-4'>
                        <Text className='text-xl font-bold text-gray-800 mb-4'>💡 Chef's Tips</Text>
                        {meal.tips && meal.tips.length > 0 ? (
                            <View className='space-y-4'>
                                {meal.tips.map((tip: string, index: number) => (
                                    <View key={index} className='flex-row bg-amber-50 p-4 rounded-xl border border-amber-100'>
                                        <Text className='text-amber-600 text-xl mr-3'>💡</Text>
                                        <Text className='flex-1 text-amber-800 text-base font-medium'>
                                            {tip}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        ) : (
                            <View className='py-8 items-center'>
                                <Text className='text-gray-500 text-lg'>💡</Text>
                                <Text className='text-gray-500 text-base mt-2'>Cooking tips coming soon!</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Recipe Steps Section */}
                <View className='px-4 py-6'>
                    <Text className='text-2xl font-bold text-gray-800 mb-4'>Recipe Instructions</Text>
                    <View className='space-y-3'>
                        {meal.recipe && meal.recipe.length > 0 ? (
                            meal.recipe.map((step: string, index: number) => (
                                <View key={index} className='flex-row bg-gray-50 p-4 rounded-xl border border-gray-100'>
                                    <View className='w-8 h-8 bg-blue-500 rounded-full items-center justify-center mr-3 mt-0.5'>
                                        <Text className='text-white font-bold text-sm'>{index + 1}</Text>
                                    </View>
                                    <Text className='flex-1 text-gray-700 text-base leading-6 font-medium'>
                                        {step}
                                    </Text>
                                </View>
                            ))
                        ) : (
                            <View className='bg-gray-50 p-8 rounded-xl items-center'>
                                <Text className='text-gray-500 text-lg'>👨‍🍳</Text>
                                <Text className='text-gray-500 text-base mt-2'>Recipe instructions coming soon!</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Category Badge */}
                <View className='px-4 pb-6'>
                    <View className='bg-orange-500 border border-gray-200 px-6 py-3 rounded-xl self-center shadow-sm'>
                        <Text className='text-white font-bold text-lg text-center'>
                            🍽️ {meal.category} Cuisine
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default RecipeDetails