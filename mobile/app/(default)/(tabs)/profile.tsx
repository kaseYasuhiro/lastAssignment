import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useAuth } from "@/contexts/auth-context";
import { router } from "expo-router";

export default function Profile() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Header with Back Button */}
      <View className="bg-white px-6 pt-14 pb-8 rounded-b-3xl shadow-sm">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-4"
          >
            <FontAwesome5 name="arrow-left" size={18} color="#374151" />
          </TouchableOpacity>
          
          <View>
            <Text className="text-3xl font-bold text-gray-800">
              My Profile
            </Text>
            <Text className="text-gray-500 mt-1">
              View and manage your account
            </Text>
          </View>
        </View>
      </View>

      <View className="px-6 mt-6">
        {/* Profile Card */}
        <View className="bg-white rounded-3xl p-6 shadow-sm items-center">
          {/* Profile Image */}
          <View className="relative mb-5">
            {user?.image ? (
              <Image
                source={{
                  uri: `http://127.0.0.1:8000/storage/${user.image}`,
                }}
                className="w-32 h-32 rounded-full"
              />
            ) : (
              <View className="w-32 h-32 rounded-full bg-lime-100 items-center justify-center">
                <FontAwesome5
                  name="user"
                  size={45}
                  color="#84CC16"
                />
              </View>
            )}

            {/* Camera Icon */}
            <View className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-lime-500 border-2 border-white items-center justify-center">
              <FontAwesome5
                name="camera"
                size={14}
                color="white"
              />
            </View>
          </View>

          {/* User Name */}
          <Text className="text-2xl font-bold text-gray-800">
            {user?.name || "Unknown User"}
          </Text>

          {/* User Email */}
          <Text className="text-gray-500 mt-1">
            {user?.email || "No email available"}
          </Text>
        </View>

        {/* User Information */}
        <View className="bg-white rounded-3xl p-5 shadow-sm mt-6">
          <Text className="text-lg font-bold text-gray-800 mb-5">
            Account Information
          </Text>

          {/* Name */}
          <View className="flex-row items-center mb-5">
            <View className="w-12 h-12 rounded-full bg-lime-100 items-center justify-center mr-4">
              <FontAwesome5
                name="user"
                size={18}
                color="#84CC16"
              />
            </View>

            <View className="flex-1">
              <Text className="text-gray-400 text-sm">
                Full Name
              </Text>

              <Text className="text-gray-800 text-lg font-semibold">
                {user?.name || "Not Available"}
              </Text>
            </View>
          </View>

          {/* Email */}
          <View className="flex-row items-center">
            <View className="w-12 h-12 rounded-full bg-lime-100 items-center justify-center mr-4">
              <FontAwesome5
                name="envelope"
                size={17}
                color="#84CC16"
              />
            </View>

            <View className="flex-1">
              <Text className="text-gray-400 text-sm">
                Email Address
              </Text>

              <Text className="text-gray-800 text-lg font-semibold">
                {user?.email || "Not Available"}
              </Text>
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View className="flex-row mt-6 gap-4">
          {/* Blogs */}
          <View className="flex-1 bg-white rounded-3xl p-5 items-center shadow-sm">
            <View className="w-14 h-14 rounded-full bg-lime-100 items-center justify-center">
              <FontAwesome5
                name="newspaper"
                size={22}
                color="#84CC16"
              />
            </View>

            <Text className="text-2xl font-bold text-gray-800 mt-3">
              0
            </Text>

            <Text className="text-gray-500 text-sm mt-1">
              Blogs Posted
            </Text>
          </View>

          {/* Likes */}
          <View className="flex-1 bg-white rounded-3xl p-5 items-center shadow-sm">
            <View className="w-14 h-14 rounded-full bg-lime-100 items-center justify-center">
              <FontAwesome5
                name="heart"
                size={22}
                color="#84CC16"
              />
            </View>

            <Text className="text-2xl font-bold text-gray-800 mt-3">
              0
            </Text>

            <Text className="text-gray-500 text-sm mt-1">
              Total Likes
            </Text>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          activeOpacity={0.8}
          className="h-14 rounded-2xl bg-red-500 items-center justify-center flex-row mt-8"
        >
          <FontAwesome5
            name="sign-out-alt"
            size={18}
            color="white"
          />

          <Text className="text-white font-bold text-lg ml-3">
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}