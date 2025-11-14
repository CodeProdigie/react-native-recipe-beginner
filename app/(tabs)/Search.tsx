import { Icons, meals } from '@/constants/constants'
import { LinearGradient } from 'expo-linear-gradient'
import React, { useMemo, useState } from 'react'
import { FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Easy', 'Medium', 'Hard', 'Italian', 'Asian', 'Breakfast', 'Desert']

  // Filter and search functionality
  const filteredMeals = useMemo(() => {
    let filtered = meals

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter((meal: { name: string; category: string }) =>
        meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meal.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply category/difficulty filter
    if (activeFilter !== 'All') {
      filtered = filtered.filter((meal: { difficulty: string; category: string }) =>
        meal.difficulty.toLowerCase() === activeFilter.toLowerCase() ||
        meal.category.toLowerCase() === activeFilter.toLowerCase()
      )
    }

    return filtered
  }, [searchQuery, activeFilter])

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-white flex-1 h-full"
    >
      <SafeAreaView className="bg-white flex-1">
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

        {/* Search Input */}
        <View className='flex flex-row items-center mx-5 my-5 p-4 border border-gray-300 rounded-xl bg-gray-50'>
          <Image source={Icons.search} className="w-5 h-5 mr-3" />
          <TextInput
            placeholder='Search recipes...'
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 text-base text-gray-700"
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} className="ml-2">
              <Text className="text-gray-400 text-xl">×</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filters */}
        <View className='mx-5 my-1 flex flex-row items-center gap-3'>
          <Image source={Icons.favorite} className="w-5 h-5" />
          <Text className='text-xl font-medium'>Filters</Text>
        </View>

        <ScrollView
          className='w-full mx-2 my-2 py-3'
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View className='flex flex-row gap-3 px-3'>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                className={`py-3 px-5 rounded-2xl ${activeFilter === filter ? 'bg-[#fc9043]' : 'bg-[#d2d2d2]'
                  }`}
                onPress={() => setActiveFilter(filter)}
              >
                <Text className={`font-semibold ${activeFilter === filter ? 'text-white' : 'text-gray-600'
                  }`}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Search Results Count */}
        <View className="mx-5 my-2 flex-row items-center justify-between">
          <Text className='font-semibold text-xl'>
            {filteredMeals.length} Recipe{filteredMeals.length !== 1 ? 's' : ''} Found
          </Text>
          {(searchQuery || activeFilter !== 'All') && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('')
                setActiveFilter('All')
              }}
              className="bg-gray-100 px-3 py-1 rounded-full"
            >
              <Text className="text-gray-600 text-sm">Clear All</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Results List */}
        {filteredMeals.length > 0 ? (
          <FlatList
            data={filteredMeals}
            renderItem={({ item }) => (
              <View className="w-full rounded-2xl shadow shadow-gray-800 bg-white overflow-hidden relative mb-5 flex flex-row mx-2">
                {/* Image */}
                <Image
                  source={item.image}
                  className="w-[42%] h-52 object-cover"
                />

                {/* Content */}
                <View className="p-4 max-w-[15rem] flex-1">
                  <Text className="font-semibold text-2xl mb-2" numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text className="text-slate-500 text-xl mb-5">{item.category}</Text>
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
              </View>
            )}
            keyExtractor={(item) => item.id?.toString() || item.name}
            scrollEnabled={false}
            nestedScrollEnabled={true}
          />
        ) : (
          // No Results Found
          <View className="mx-5 my-10 items-center justify-center py-12">
            <Text className="text-6xl mb-4">🔍</Text>
            <Text className="text-xl font-semibold text-gray-700 mb-2">No recipes found</Text>
            <Text className="text-gray-500 text-center mb-4">
              Try adjusting your search or filters
            </Text>
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('')
                setActiveFilter('All')
              }}
              className="bg-[#fc9043] px-6 py-3 rounded-xl"
            >
              <Text className="text-white font-semibold">Reset Search</Text>
            </TouchableOpacity>
          </View>
        )}

      </SafeAreaView>
    </ScrollView>
  )
}

export default Search