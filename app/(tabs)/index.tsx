import { Bell, CheckCircle2, Coffee, Home as HomeIcon, Menu, Plus, Search, ShoppingBag, Sprout, Star } from 'lucide-react-native';
import React from 'react';
import { Image, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Mock Data matching your design exactly
const LOADS = [
  {
    id: '1',
    title: 'Rice (Grade A)',
    icon: <Sprout size={24} color="#16a34a" />,
    status: 'VERIFIED',
    payout: 'TZS 1.2M',
    pickup: 'Mbeya, Tanzania',
    destination: 'Kigali, Rwanda',
    user: 'John Doe',
    rating: '4.8/5',
    weight: '12 Tons',
    isActive: true, // For the green border on the left
  },
  {
    id: '2',
    title: 'Raw Coffee Beans',
    icon: <Coffee size={24} color="#475569" />,
    status: 'VERIFIED',
    payout: 'TZS 2.5M',
    pickup: 'Arusha, Tanzania',
    destination: 'Mombasa, Kenya',
    user: 'Mama Kilimanjaro Exp.',
    rating: '5.0/5',
    weight: '22 Tons',
    isActive: false,
  },
  {
    id: '3',
    title: 'Bulk Cement Bags',
    icon: <HomeIcon size={24} color="#475569" />,
    status: 'AWAITING VERIFICATION',
    payout: 'TZS 850k',
    pickup: 'Tanga, Tanzania',
    destination: 'Dar es Salaam',
    user: 'Salum Builders',
    rating: '4.2/5',
    weight: '30 Tons',
    isActive: false,
    isPending: true, // Gray badge text
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc]">
      
      {/* TOP HEADER */}
      <View className="flex-row justify-between items-center px-5 pt-4 mb-6">
        <View className="flex-row items-center">
          <TouchableOpacity>
            <Menu size={28} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-slate-900 ml-4">MzigoLink</Text>
        </View>
        <View className="flex-row items-center space-x-4">
          <TouchableOpacity className="relative">
            <Bell size={24} color="#475569" />
            <View className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
          </TouchableOpacity>
          <View className="w-10 h-10 bg-slate-300 rounded-full overflow-hidden">
             {/* Placeholder for User Avatar */}
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100?img=11' }} 
              className="w-full h-full"
            />
          </View>
        </View>
      </View>

      <ScrollView className="px-5 flex-1" showsVerticalScrollIndicator={false}>
        
        {/* SEARCH BAR */}
        <View className="flex-row items-center bg-white border border-slate-100 rounded-2xl p-4 mb-5 shadow-sm">
          <Search size={20} color="#94a3b8" />
          <TextInput 
            placeholder="Search routes or goods..." 
            className="flex-1 ml-3 text-base text-slate-800"
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* FILTER PILLS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8">
          <TouchableOpacity className="bg-[#15803d] px-5 py-2.5 rounded-full mr-3 shadow-sm">
            <Text className="text-white font-bold text-sm">Dar es Salaam</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-slate-200 px-5 py-2.5 rounded-full mr-3">
            <Text className="text-slate-600 font-bold text-sm">Kigali</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-slate-200 px-5 py-2.5 rounded-full mr-3">
            <Text className="text-slate-600 font-bold text-sm">Arusha</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-slate-200 px-5 py-2.5 rounded-full mr-3">
             <Text className="text-slate-600 font-bold text-sm">Dodoma</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* SECTION HEADER */}
        <View className="mb-4">
          <Text className="text-xs font-bold text-green-700 tracking-widest mb-1 uppercase">Available Shipments</Text>
          <View className="flex-row justify-between items-end">
            <Text className="text-3xl font-black text-slate-900">Active Loads Nearby</Text>
            <Text className="text-slate-500 text-sm font-medium mb-1">24 loads found</Text>
          </View>
        </View>

        {/* LOAD CARDS */}
        {LOADS.map((load) => (
          <View 
            key={load.id} 
            className={`bg-white rounded-3xl p-5 mb-5 shadow-sm border ${
              load.isActive ? 'border-l-4 border-l-[#16a34a] border-y-slate-100 border-r-slate-100' : 'border-slate-100'
            }`}
          >
            {/* Top Row: Icon, Title, Badge, Payout */}
            <View className="flex-row justify-between items-start mb-5">
              <View className="flex-row items-center flex-1">
                <View className="w-12 h-12 bg-green-50 rounded-2xl items-center justify-center mr-4">
                  {load.icon}
                </View>
                <View>
                  <Text className="text-xl font-bold text-slate-900">{load.title}</Text>
                  <View className={`flex-row items-center mt-1 px-2 py-0.5 rounded-md self-start ${
                    load.isPending ? 'bg-slate-100' : 'bg-green-100'
                  }`}>
                    <Text className={`text-[10px] font-bold mr-1 ${
                      load.isPending ? 'text-slate-500' : 'text-green-700'
                    }`}>
                      {load.status}
                    </Text>
                    {!load.isPending && <CheckCircle2 size={12} color="#15803d" />}
                  </View>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-xs font-bold text-slate-400 tracking-wider mb-1">EST. PAYOUT</Text>
                <Text className={`text-xl font-black ${load.isPending ? 'text-slate-900' : 'text-green-700'}`}>
                  {load.payout}
                </Text>
              </View>
            </View>

            {/* Middle Row: Timeline Route */}
            <View className="flex-row mb-6 ml-2">
              {/* Dots and Line */}
              <View className="items-center mr-4 mt-1">
                <View className="w-3 h-3 rounded-full bg-[#16a34a]" />
                <View className="w-[2px] h-10 bg-slate-200 my-1" />
                <View className="w-3 h-3 rounded-full border-2 border-slate-300 bg-white" />
              </View>
              {/* Locations */}
              <View className="flex-1 justify-between h-16">
                <View>
                  <Text className="text-[10px] font-bold text-slate-400 tracking-widest">PICKUP</Text>
                  <Text className="text-base font-semibold text-slate-900">{load.pickup}</Text>
                </View>
                <View>
                  <Text className="text-[10px] font-bold text-slate-400 tracking-widest">DESTINATION</Text>
                  <Text className="text-base font-semibold text-slate-900">{load.destination}</Text>
                </View>
              </View>
            </View>

            {/* Bottom Row: User Info & Weight */}
            <View className="flex-row items-center justify-between border-t border-slate-100 pt-4">
              <View className="flex-row items-center">
                <Image 
                  source={{ uri: `https://i.pravatar.cc/100?img=${parseInt(load.id) + 30}` }} 
                  className="w-10 h-10 rounded-full mr-3"
                />
                <View>
                  <Text className="text-sm font-bold text-slate-900">{load.user}</Text>
                  <View className="flex-row items-center">
                    <Star size={12} color="#f59e0b" fill="#f59e0b" />
                    <Text className="text-xs font-medium text-slate-600 ml-1">{load.rating}</Text>
                  </View>
                </View>
              </View>
              
              <View className="bg-slate-50 flex-row items-center px-3 py-2 rounded-xl">
                <ShoppingBag size={14} color="#64748b" />
                <Text className="text-sm font-bold text-slate-700 ml-2">{load.weight}</Text>
              </View>
            </View>
          </View>
        ))}
        
        {/* Spacer for bottom navigation */}
        <View className="h-24" />
      </ScrollView>

      {/* FLOATING ACTION BUTTON */}
      <TouchableOpacity 
        className="absolute bottom-6 right-6 w-16 h-16 bg-[#22c55e] rounded-full items-center justify-center shadow-lg elevation-5"
        style={{ shadowColor: '#16a34a', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }}
      >
        <Plus size={32} color="white" />
      </TouchableOpacity>

    </SafeAreaView>
  );
}