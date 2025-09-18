import { Event, EventType } from "@/lib/types";
import React from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import EventMap from "./EventMap";

const { height: screenHeight } = Dimensions.get("window");

const EVENT_TYPE_COLORS = {
  [EventType.SPEAKER]: "#00FFFF",
  [EventType.WORKSHOP]: "#FF69B4",
  [EventType.QNA]: "#32FF32",
  [EventType.MINIEVENT]: "#DA70D6",
  [EventType.MEAL]: "#FFA500",
  [EventType.OTHER]: "#1E90FF",
};

interface EventModalProps {
  visible: boolean;
  event: Event | null;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ visible, event, onClose }) => {
  if (!event) return null;

  const eventTypeColor =
    EVENT_TYPE_COLORS[event.eventType as EventType] ||
    EVENT_TYPE_COLORS[EventType.OTHER];

  const location =
    event.locations && event.locations.length > 0 ? event.locations[0] : null;

  // Format the date from timestamp
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" });
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const day = date.getDate();
    const year = date.getFullYear();
    const time = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return `${dayOfWeek}, ${month} ${day}, ${year} at ${time}`;
  };

  const formatDuration = () => {
    const durationMinutes = (event.endTime - event.startTime) / 60;
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;

    if (hours > 0) {
      return `${hours}h ${minutes > 0 ? `${minutes}m` : ""}`;
    }
    return `${minutes}m`;
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHandle} />
          </View>

          <ScrollView
            style={styles.modalContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.eventHeader}>
              <Text style={styles.eventTypeText}>{event.eventType}</Text>
              <Text style={[styles.eventTitle, { color: eventTypeColor }]}>
                {event.name}
              </Text>
              <Text style={styles.eventDate}>
                {formatDate(event.startTime)}
              </Text>
              <Text style={styles.eventDuration}>
                Duration: {formatDuration()}
              </Text>
            </View>

            {location && (
              <View style={styles.locationSection}>
                <Text style={styles.sectionTitle}>Location</Text>
                <View style={styles.mapContainer}>
                  <EventMap location={location} eventName={event.name} />
                </View>
                <Text style={styles.locationText}>{location.description}</Text>
              </View>
            )}

            <View style={styles.descriptionSection}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.descriptionText}>{event.description}</Text>
            </View>

            <View style={styles.detailsSection}>
              <Text style={styles.sectionTitle}>Event Details</Text>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Type:</Text>
                <Text style={[styles.detailValue, { color: eventTypeColor }]}>
                  {event.eventType}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Points:</Text>
                <Text style={styles.detailValue}>{event.points}</Text>
              </View>
              {event.sponsor && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Sponsor:</Text>
                  <Text style={styles.detailValue}>{event.sponsor}</Text>
                </View>
              )}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Staff Only:</Text>
                <Text style={styles.detailValue}>
                  {event.isStaff ? "Yes" : "No"}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Private:</Text>
                <Text style={styles.detailValue}>
                  {event.isPrivate ? "Yes" : "No"}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Async:</Text>
                <Text style={styles.detailValue}>
                  {event.isAsync ? "Yes" : "No"}
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
  },
  modalContainer: {
    backgroundColor: "#1a1a1a",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: screenHeight * 0.9,
    minHeight: screenHeight * 0.6,
  },
  modalHeader: {
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomColor: "rgba(255,255,255,0.1)",
    position: "relative",
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  eventHeader: {
    marginBottom: 24,
  },
  eventTypeText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontWeight: "500",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    lineHeight: 30,
  },
  eventDate: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  eventDuration: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
  },
  locationSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  mapContainer: {
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
  },
  locationText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    lineHeight: 18,
  },
  descriptionSection: {
    marginBottom: 24,
  },
  descriptionText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    lineHeight: 20,
  },
  detailsSection: {
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  detailLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 14,
    fontWeight: "500",
  },
  detailValue: {
    color: "white",
    fontSize: 14,
    fontWeight: "400",
  },
});

export default EventModal;
