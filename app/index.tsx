import EventListItem from "@/components/EventListItem";
import EventModal from "@/components/EventModal";
import SpaceBackground from "@/components/SpaceBackground";
import { FlashList } from "@shopify/flash-list";
import { useState } from "react";
import { RefreshControl, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEvents } from "../lib/events";
import { Event } from "../lib/types";

export default function Index() {
  const { eventData, isLoading, error, refetch } = useEvents();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleEventPress = (event: Event) => {
    setSelectedEvent(event);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedEvent(null);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  if (isLoading) return <Text>Loading events...</Text>;
  if (error) return <Text>Error loading events</Text>;

  return (
    <View style={styles.app}>
      <SafeAreaView style={styles.body}>
        <SpaceBackground starCount={900} color="white" brightness={0.4} />
        {eventData && (
          <FlashList
            data={eventData}
            renderItem={({ item }) => (
              <EventListItem
                event={item}
                onPress={() => handleEventPress(item)}
              />
            )}
            ListHeaderComponent={<Text style={styles.header}>Our Events</Text>}
            ListHeaderComponentStyle={{ paddingTop: 10, paddingBottom: 10 }}
            contentContainerStyle={styles.listContainer}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor="rgba(255, 255, 255, .6)"
              />
            }
          />
        )}
        <EventModal
          visible={modalVisible}
          event={selectedEvent}
          onClose={handleCloseModal}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    width: "100%",
    backgroundColor: "black",
  },
  body: {
    flex: 1,
    width: "100%",
    padding: 16,
  },
  listContainer: {},
  separator: {
    height: 12,
  },
  text: {
    color: "white",
    fontSize: 14,
  },
  header: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
