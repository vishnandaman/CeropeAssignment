import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StyleSheet,
  Image,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const PRODUCT_CARD_WIDTH = (SCREEN_WIDTH - 72) / 2;

const TAB_OPTIONS = ["Individual Pieces", "Complete Outfits"];
const PRODUCT_ROWS = 3;
const PRODUCTS_PER_ROW = 2;
const STAR_RATING = 5;

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState(TAB_OPTIONS[0]);

  const handleSearchChange = (text) => {
    // search functionality
  };

  const handleCameraPress = () => {
    // camera functionality
  };

  const handleNavPress = (screen) => {
    // navigation
  };
  const renderProductCard = (cardImage, index) => {
    const isCard1 = index % 2 === 0;
    const productData = {
      price: "₹1,199.00",
      description: "Zara Mini Cross-body Bag Zara Minis-body Bag",
      rating: 120,
    };

    return (
      <TouchableOpacity 
        key={index} 
        style={styles.prodCard}
        activeOpacity={0.8}
        onPress={() => {
          console.log(`Product ${index + 1} pressed`);
        }}
      >
        <Image 
          source={isCard1 ? require('../assets/images/card1.png') : require('../assets/images/card2.png')}
          style={styles.productCardImage}
          resizeMode="cover"
        />
        <Text style={styles.price}>{productData.price}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {productData.description}
        </Text>
        <View style={styles.starRow}>
          {Array.from({ length: STAR_RATING }).map((_, idx) => (
            <Ionicons key={idx} name="star" size={13} color="#FFD700" />
          ))}
          <Text style={styles.starCount}>{productData.rating}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => {
              console.log("Menu pressed");
            }}
          >
            <Ionicons name="menu-outline" size={26} color="#202020" />
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              activeOpacity={0.7}
              onPress={() => {
                console.log("Flag pressed");
              }}
            >
              <Ionicons name="flag-outline" size={24} color="#5A5A5A" style={styles.flagIcon} />
            </TouchableOpacity>
            <TouchableOpacity 
              activeOpacity={0.7}
              onPress={() => {
                console.log("Profile pressed");
              }}
            >
              <Image 
                source={require('../assets/images/profile icon.png')}
                style={styles.profileImg}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar Section */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#7A7A7A" />
          <TextInput
            placeholder="Ask StyleBot"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
            onChangeText={handleSearchChange}
            returnKeyType="search"
          />
          <Ionicons name="time-outline" size={20} style={styles.timeIcon} color="#727272" />
          <TouchableOpacity onPress={handleCameraPress} activeOpacity={0.7}>
            <Ionicons name="camera-outline" size={22} color="#6A6A6A" />
          </TouchableOpacity>
        </View>

        {/* Weekly Outfit Planner Section */}
        <View style={styles.weeklyPlannerContainer}>
          <Image 
            source={require('../assets/images/weekly planner.jpg')}
            style={styles.weeklyPlannerImage}
            resizeMode="cover"
          />
        </View>

        {/* Trend Of The Month Section */}
        <View style={styles.trendMainCard}>
          <View style={styles.trendBanner}>
            <Text style={styles.trendBannerText}>Trend Of The Month</Text>
          </View>

          <View style={styles.trendCardsContainer}>
            {/* Trend Cards with overlapping effect */}
            {[
              { image: require('../assets/images/left girl.png'), label: 'Chic', style: styles.trendCardLeft },
              { image: require('../assets/images/middle girl.png'), label: 'Party', style: styles.trendCardMiddle },
              { image: require('../assets/images/right girl.png'), label: 'Casual', style: styles.trendCardRight },
            ].map((item, index) => (
              <View key={index} style={[styles.trendCard, item.style]}>
                <Image 
                  source={item.image}
                  style={styles.trendImg}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['#4D00FF', '#20055F', '#B8A1EF']}
                  locations={[0.0002, 0.5001, 1]}
                  start={{ x: -0.1786, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={styles.priceTag}
                >
                  <Text style={styles.priceTagText}>₹1,199.00 | {item.label}</Text>
                </LinearGradient>
              </View>
            ))}
          </View>
        </View>

        {/* Body Shape & Skin Color Analysis Section */}
        <View style={styles.whiteCardAnalysis}>
          <View style={styles.analysisRow}>
            {[
              { 
                title: 'Body Shape Analysis', 
                icon: require('../assets/images/body shape -icon.png'),
                cameraStyle: styles.anaCam 
              },
              { 
                title: 'Skin Color Analysis', 
                icon: require('../assets/images/skin-color icon.png'),
                cameraStyle: styles.anaCamPink 
              },
            ].map((item, index) => (
              <LinearGradient
                key={index}
                colors={['#FDFCF7', '#FFFFE8', 'rgba(255, 167, 246, 0.4)']}
                locations={[0, 0, 0.7287]}
                style={styles.analysisCardGradient}
              >
                <View style={styles.analysisLeft}>
                  <Text style={styles.analysisTxt}>{item.title}</Text>
                  <TouchableOpacity 
                    style={item.cameraStyle}
                    activeOpacity={0.7}
                    onPress={() => console.log(`${item.title} camera pressed`)}
                  >
                    <Ionicons name="camera-outline" size={22} color="#6A6A6A" />
                  </TouchableOpacity>
                </View>
                <View style={styles.analysisRight}>
                  <Image 
                    source={item.icon}
                    style={styles.analysisIcon}
                    resizeMode="contain"
                  />
                </View>
              </LinearGradient>
            ))}
          </View>
        </View>

        {/* Outfits For You By AI Section */}
        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>
            Outfits For You By AI:
          </Text>

          {/* Tab Navigation */}
          <View style={styles.tabRow}>
            {TAB_OPTIONS.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabTxt, activeTab === tab && styles.tabTxtActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Product Grid */}
          <View style={styles.productContainer}>
            {Array.from({ length: PRODUCT_ROWS }).map((_, rowIndex) => (
              <View key={rowIndex} style={styles.productRow}>
                {Array.from({ length: PRODUCTS_PER_ROW }).map((_, colIndex) => 
                  renderProductCard(null, rowIndex * PRODUCTS_PER_ROW + colIndex)
                )}
              </View>
            ))}
          </View>
        </View>

      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.nav}>
        {[
          { icon: 'home', label: 'Home', isActive: true },
          { icon: 'person-outline', label: 'For you!' },
          { icon: 'chatbubbles-outline', label: 'AI Pal' },
          { icon: 'brush-outline', label: 'Hire an Artist' },
          { icon: 'grid-outline', label: 'All Features' },
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={item.isActive ? styles.navItemActive : styles.navItem}
                activeOpacity={0.7}
                onPress={() => handleNavPress(item.label)}
              >
            <Ionicons 
              name={item.icon} 
              size={item.isActive ? 24 : 23} 
              color={item.isActive ? "#7C3AED" : "#666"} 
            />
            <Text style={item.isActive ? styles.navActiveTxt : styles.navTxt}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

    </SafeAreaView>
  );
}

// Stylesheet - Matching Figma design specifications
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "#EDE6FF",
  },
  scrollContent: {
    paddingBottom: 100, // Space for bottom navigation
  },
  // Header Styles
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    backgroundColor: "#F7F0FF",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  flagIcon: {
    marginRight: 18,
  },
  profileImg: {
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: "hidden",
  },

  // Search Bar Styles
  searchBox: {
    backgroundColor: "#fff",
    marginTop: 12,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    shadowOpacity: 0.05,
    elevation: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#222",
    fontFamily: "Nunito-Regular",
  },
  timeIcon: {
    marginRight: 12,
  },

  // Card Container Styles
  whiteCard: {
    backgroundColor: "#fff",
    margin: 14,
    borderRadius: 20,
    padding: 18,
  },
  whiteCardAnalysis: {
    backgroundColor: "#fff",
    marginHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 20,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  // Typography Styles
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 15,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  titleCenter: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginBottom: 15,
    fontFamily: "Nunito-Bold",
  },
  sub: {
    color: "#777",
    fontSize: 14,
    marginBottom: 16,
    fontFamily: "Nunito-Regular",
  },

  // Weekly Planner Styles
  weeklyPlannerContainer: {
    marginHorizontal: 8,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 16,
    overflow: "hidden",
  },
  weeklyPlannerImage: {
    width: "100%",
    height: 400,
    borderRadius: 16,
  },

  // Trend Of The Month Styles
  trendMainCard: {
    backgroundColor: "#A9ACEE",
    margin: 14,
    borderRadius: 20,
    padding: 18,
    paddingBottom: 30,
    overflow: "visible",
  },
  trendBanner: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  trendBannerText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Nunito-Bold",
  },
  trendCardsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    marginTop: -10,
  },
  trendCard: {
    position: "relative",
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  trendCardLeft: {
    width: 180,
    height: 240,
    marginRight: -15,
    zIndex: 2,
    transform: [{ scale: 0.9 }],
  },
  trendCardMiddle: {
    width: 200,
    height: 260,
    zIndex: 3,
    transform: [{ scale: 1 }],
  },
  trendCardRight: {
    width: 180,
    height: 240,
    marginLeft: -15,
    zIndex: 2,
    transform: [{ scale: 0.9 }],
  },
  trendImg: {
    width: "100%",
    height: "100%",
  },
  priceTag: {
    position: "absolute",
    top: 12,
    left: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  priceTagText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#fff",
    fontFamily: "Nunito-Bold",
  },

  // Analysis Cards Styles
  analysisRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  analysisCardGradient: {
    width: "48%",
    padding: 14,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 160,
  },
  analysisLeft: {
    width: "62%",
    justifyContent: "space-between",
    height: "100%",
    paddingRight: 8,
  },
  analysisRight: {
    width: "35%",
    height: 150,
    justifyContent: "center",
    alignItems: "center",
  },
  analysisIcon: {
    width: "100%",
    height: "100%",
  },
  analysisTxt: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
    fontFamily: "Nunito-Bold",
    flexWrap: "wrap",
    lineHeight: 24,
  },
  anaCam: {
    alignSelf: "flex-start",
    marginTop: "auto",
  },
  anaCamPink: {
    alignSelf: "flex-start",
    marginTop: "auto",
  },

  // Tab Navigation Styles
  tabRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
    marginBottom: 18,
  },
  tab: {
    paddingBottom: 10,
    marginRight: 25,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#7C3AED",
  },
  tabTxt: {
    fontSize: 15,
    fontWeight: "600",
    color: "#888",
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  tabTxtActive: {
    color: "#7C3AED",
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },

  // Product Grid Styles
  productContainer: {
    marginTop: 8,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  prodCard: {
    width: PRODUCT_CARD_WIDTH,
    marginHorizontal: 3,
  },
  productCardImage: {
    width: "100%",
    height: 190,
    borderRadius: 16,
  },
  price: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111",
    marginTop: 8,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  desc: {
    fontSize: 13,
    color: "#6A6A6A",
    marginTop: 2,
    marginBottom: 2,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  starRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  starCount: {
    marginLeft: 6,
    fontSize: 12,
    color: "#444",
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },

  // Bottom Navigation Styles
  nav: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    marginHorizontal: 30,
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  navItem: {
    alignItems: "center",
    width: "20%",
    paddingVertical: 6,
  },
  navTxt: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
  navItemActive: {
    backgroundColor: "#f0e1ff",
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  navActiveTxt: {
    fontSize: 11,
    color: "#7C3AED",
    marginTop: 2,
    fontWeight: "700",
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Text' : 'Roboto',
  },
});
