import { meals } from '@/constants/constants'
import React, { useState } from 'react'
import { FlatList, Image, ImageSourcePropType, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Favorite = () => {
  // Mock favorite recipe IDs - in a real app, this would come from storage/database
  const [favoriteIds, setFavoriteIds] = useState([1, 3]) // Initially favorites: Pasta and Avocado Toast

  // Get favorite meals
  const favoriteMeals = meals.filter((meal: { id: number }) => favoriteIds.includes(meal.id))

  // Toggle favorite status
  const toggleFavorite = (mealId: number) => {
    setFavoriteIds(prev => {
      if (prev.includes(mealId)) {
        // Remove from favorites
        return prev.filter(id => id !== mealId)
      } else {
        // Add to favorites
        return [...prev, mealId]
      }
    })
  }

  const renderFavoriteItem = ({ item }: { item: typeof meals[number] }) => (
    <View className="bg-white rounded-2xl shadow shadow-gray-300 mb-4 overflow-hidden">
      <View className="relative">
        <Image source={item.image} className="w-full h-48" />

        {/* Heart Icon */}
        <TouchableOpacity
          className="absolute top-4 right-4 bg-white/80 p-2 rounded-full"
          onPress={() => toggleFavorite(item.id)}
        >
          <Text className="text-xl">❤️</Text>
        </TouchableOpacity>

        {/* Category Badge */}
        <View className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-full">
          <Text className="text-white text-sm font-medium">{item.category}</Text>
        </View>
      </View>

      <View className="p-4">
        <Text className="text-xl font-bold text-gray-800 mb-2">{item.name}</Text>

        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center space-x-4">
            <Text className="text-gray-600">🕒 {item.duration}</Text>
            <Text className="text-gray-600">⭐ {item.rating}</Text>
          </View>
          <View className="bg-orange-100 px-3 py-1 rounded-full">
            <Text className="text-orange-600 font-semibold text-sm">{item.difficulty}</Text>
          </View>
        </View>

        {/* Additional Info */}
        <View className="flex-row justify-between items-center pt-3 border-t border-gray-100">
          <View className="flex-row items-center">
            <Text className="text-gray-500 text-sm">👥 {item.servings} servings</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-gray-500 text-sm">🔥 {item.calories} cal</Text>
          </View>
        </View>
      </View>
    </View>
  )

  const EmptyFavorites = () => (
    <View className="flex-1 justify-center items-center px-6 py-16">
      <Text className="text-6xl mb-4">💔</Text>
      <Text className="text-2xl font-bold text-gray-800 mb-3 text-center">
        No Favorites Yet
      </Text>
      <Text className="text-gray-500 text-center text-lg leading-6 mb-8">
        Start adding recipes to your favorites by tapping the heart icon on any recipe
      </Text>

      {/* Sample recipes for quick add */}
      <View className="w-full">
        <Text className="text-lg font-semibold text-gray-800 mb-4 text-center">
          Try adding these popular recipes:
        </Text>
        <View className="space-y-3">
          {meals.slice(0, 2).map((meal: { id: React.Key | null | undefined; image: ImageSourcePropType | undefined; name: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; category: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; duration: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined }) => (
            <TouchableOpacity
              key={meal.id}
              className="bg-gray-50 p-4 rounded-xl flex-row items-center"
              onPress={() => typeof meal.id === 'number' && toggleFavorite(meal.id)}
            >
              <Image source={meal.image} className="w-12 h-12 rounded-lg mr-3" />
              <View className="flex-1">
                <Text className="font-semibold text-gray-800">{meal.name}</Text>
                <Text className="text-gray-500 text-sm">{meal.category} • {meal.duration}</Text>
              </View>
              <View className="bg-red-100 p-2 rounded-full">
                <Text className="text-red-500">🤍</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-5 py-4 shadow shadow-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-3xl font-bold text-gray-800">My Favorites</Text>
            <Text className="text-gray-500 text-lg">
              {favoriteMeals.length} recipe{favoriteMeals.length !== 1 ? 's' : ''} saved
            </Text>
          </View>
          <View className="bg-red-100 p-3 rounded-full">
            <Text className="text-2xl">❤️</Text>
          </View>
        </View>
      </View>

      {/* Favorites List */}
      <View className="flex-1 px-5 py-4">
        {favoriteMeals.length > 0 ? (
          <FlatList
            data={favoriteMeals}
            renderItem={renderFavoriteItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <EmptyFavorites />
        )}
      </View>

      {/* Quick Stats Footer */}
      {favoriteMeals.length > 0 && (
        <View className="bg-white px-5 py-16 border-t border-gray-200">
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className="text-2xl font-bold text-orange-600">
                {Math.round(favoriteMeals.reduce((acc: any, meal: { calories: any }) => acc + meal.calories, 0) / favoriteMeals.length)}
              </Text>
              <Text className="text-gray-500 text-sm">Avg Calories</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-green-600">
                {Math.round(favoriteMeals.reduce((acc: number, meal: { duration: string }) => acc + parseInt(meal.duration), 0) / favoriteMeals.length)}m
              </Text>
              <Text className="text-gray-500 text-sm">Avg Time</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-blue-600">
                {(favoriteMeals.reduce((acc: any, meal: { rating: any }) => acc + meal.rating, 0) / favoriteMeals.length).toFixed(1)}
              </Text>
              <Text className="text-gray-500 text-sm">Avg Rating</Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  )
}

export default Favorite