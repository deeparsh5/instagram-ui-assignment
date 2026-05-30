import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Button,
  Alert,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.username}>arshjatt_</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
  source={require("../../assets/images/profile.jpg")}
  style={styles.profileImage}
/>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>39</Text>
            <Text style={styles.statText}>posts</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>900</Text>
            <Text style={styles.statText}>followers</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>372</Text>
            <Text style={styles.statText}>following</Text>
          </View>
        </View>
      </View>

      {/* Bio */}
      <View style={styles.bioContainer}>
        <Text style={styles.bioText}>ਨਿਰਉ ਨਿਰਵੈਰ🙏</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <View style={styles.fakeButton}>
          <Text style={styles.buttonText}>Edit profile</Text>
        </View>

        <View style={styles.fakeButton}>
          <Text style={styles.buttonText}>Share profile</Text>
        </View>
      </View>

      {/* Story Highlights */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storyContainer}
      >
        {[1, 2, 3, 4, 5].map((item) => (
          <View key={item} style={styles.storyItem}>
            <Image
              source={{
                uri: `https://picsum.photos/20${item}`,
              }}
              style={styles.storyImage}
            />
          </View>
        ))}
      </ScrollView>

      {/* Post Grid */}
      <View style={styles.grid}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Image
            key={item}
            source={{
              uri: `https://picsum.photos/40${item}`,
            }}
            style={styles.postImage}
          />
        ))}
      </View>

      {/* Required Assignment Button */}
      <View style={styles.alertButton}>
        <Button
          title="Alert"
          onPress={() => Alert.alert("Alert Button pressed")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  username: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },

  profileSection: {
    flexDirection: "row",
    paddingHorizontal: 20,
    alignItems: "center",
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#666",
  },

  statsContainer: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
    marginLeft: 15,
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  statText: {
    color: "white",
    fontSize: 16,
  },

  bioContainer: {
    paddingHorizontal: 20,
    marginTop: 15,
  },

  bioText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 20,
  },

  fakeButton: {
    backgroundColor: "#2c2c2c",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  storyContainer: {
    marginTop: 25,
    paddingLeft: 20,
  },

  storyItem: {
    marginRight: 15,
  },

  storyImage: {
    width: 75,
    height: 75,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#555",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 25,
  },

  postImage: {
    width: "33.3%",
    height: 180,
  },

  alertButton: {
    margin: 20,
    marginBottom: 40,
  },
});