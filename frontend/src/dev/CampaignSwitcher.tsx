import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function CampaignSwitcher({
  campaigns,
  current,
  onChange,
}: {
  campaigns: { id: string; label: string }[];
  current: string;
  onChange: (campaignId: string) => void;
}) {
  return (
    <View style={styles.wrap}>
      {campaigns.map((campaign) => {
        const active = campaign.id === current;

        return (
          <Pressable
            accessibilityHint={`Switches the homepage to the ${campaign.label} campaign`}
            accessibilityLabel={`${campaign.label} campaign${active ? ", currently active" : ""}`}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            key={campaign.id}
            onPress={() => onChange(campaign.id)}
            style={[styles.button, active ? styles.active : styles.inactive]}
          >
            <Text numberOfLines={1} style={[styles.label, active ? styles.activeLabel : styles.inactiveLabel]}>
              {campaign.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderColor: "rgba(17,24,39,0.1)",
    borderRadius: 16,
    borderWidth: 1,
    bottom: 18,
    flexDirection: "row",
    gap: 6,
    left: 12,
    padding: 6,
    position: "absolute",
    right: 12,
  },
  button: {
    alignItems: "center",
    borderRadius: 11,
    flex: 1,
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  active: {
    backgroundColor: "#111827",
  },
  inactive: {
    backgroundColor: "#F3F4F6",
  },
  label: {
    fontSize: 11,
    fontWeight: "900",
  },
  activeLabel: {
    color: "#FFFFFF",
  },
  inactiveLabel: {
    color: "#111827",
  },
});
