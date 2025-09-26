import React, { useEffect, useState } from 'react';
import {
  Icon,
  Badge,
  NativeTabs,
} from "expo-router/unstable-native-tabs";

export default function TabLayout() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setTimeout(() => {
      setCount(count + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, [count]);

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Icon sf="house.fill"  />,
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="explore" >
        <Icon sf="paperplane.fill" />
        <Badge>{count.toString()}</Badge>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="exploreAgain" role="search">
        <Icon sf="paperplane.fill" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
