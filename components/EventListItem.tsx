import { Event, EventType } from "@/lib/types";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EventMap from "./EventMap";
const MAX_DESCRIPTION_LENGTH = 100;

const EVENT_TYPE_COLORS = {
  [EventType.SPEAKER]: "#00FFFF",
  [EventType.WORKSHOP]: "#FF69B4",
  [EventType.QNA]: "#32FF32",
  [EventType.MINIEVENT]: "#DA70D6",
  [EventType.MEAL]: "#FFA500",
  [EventType.OTHER]: "#1E90FF",
};

const EventListItem = ({
  event,
  onPress,
}: {
  event: Event;
  onPress: () => void;
}) => {
  const formattedDescription: string =
    event.description.substring(0, MAX_DESCRIPTION_LENGTH) +
    (event.description.length > MAX_DESCRIPTION_LENGTH ? "..." : "");

  const eventTypeColor =
    EVENT_TYPE_COLORS[event.eventType as EventType] ||
    EVENT_TYPE_COLORS[EventType.OTHER];

  const location =
    event.locations && event.locations.length > 0 ? event.locations[0] : null;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "short" });
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const time = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return `${dayOfWeek}, ${month} ${day} • ${time}`;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.contentRow}>
        <View style={styles.mapContainer}>
          {location ? (
            <EventMap location={location} eventName={event.name} />
          ) : (
            <View style={styles.mapPlaceholder}>
              <Text style={styles.placeholderText}>📍</Text>
              <Text style={styles.placeholderSubtext}>No Location</Text>
            </View>
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.dateText}>{formatDate(event.startTime)}</Text>
          <Text style={[styles.headerText, { color: eventTypeColor }]}>
            {event.name}
          </Text>
          <Text style={styles.descriptionText}>{formattedDescription}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 16,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    borderColor: "rgba(255,255,255,.5)",
    borderRadius: 16,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderTopWidth: 1,
    borderRightWidth: 1,
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  mapContainer: {
    width: 100,
    height: 100,
    borderRadius: 8,
    overflow: "hidden",
  },
  mapPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255,255,255,.08)",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  placeholderText: {
    fontSize: 20,
    marginBottom: 2,
  },
  placeholderSubtext: {
    color: "rgba(255,255,255,.6)",
    fontSize: 8,
    textAlign: "center",
  },
  textContainer: {
    flex: 1,
    paddingLeft: 4,
  },
  dateText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 4,
  },
  headerText: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    lineHeight: 20,
  },
  descriptionText: {
    color: "rgb(180, 180, 180)",
    fontSize: 13,
    lineHeight: 16,
  },
});
export default EventListItem;
