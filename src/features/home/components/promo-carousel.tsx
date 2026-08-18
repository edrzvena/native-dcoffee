import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';

import { BrandRings } from '@/src/components/icons';
import { AppText } from '@/src/components/ui';
import { BANNERS, BANNER_ROTATE_MS, type Banner } from '@/src/data/banners';

/** Horizontal screen padding applied by <Screen>, needed to size each page. */
const SCREEN_PADDING = 20;

export function PromoCarousel() {
  const { width } = useWindowDimensions();
  const pageWidth = width - SCREEN_PADDING * 2;

  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (next: number) => {
      setIndex(next);
      scrollRef.current?.scrollTo({ x: next * pageWidth, animated: true });
    },
    [pageWidth],
  );

  // Auto-advance; any manual scroll resets the timer via the index dependency.
  useEffect(() => {
    const timer = setTimeout(() => goTo((index + 1) % BANNERS.length), BANNER_ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, goTo]);

  return (
    <View>
      {/* The rounding lives on a wrapper View, not the ScrollView: Android
          does not clip a scroll view's children to its own border radius, so
          the banners kept square corners there while web rounded them. */}
      <View className="overflow-hidden rounded-[22px]">
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(event) =>
            setIndex(Math.round(event.nativeEvent.contentOffset.x / pageWidth))
          }
        >
          {BANNERS.map((banner) => (
            <BannerCard key={banner.id} banner={banner} width={pageWidth} />
          ))}
        </ScrollView>
      </View>

      <View className="mt-3 flex-row justify-center gap-1.5">
        {BANNERS.map((banner, i) => (
          <Pressable
            key={banner.id}
            onPress={() => goTo(i)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Show promo ${i + 1}`}
            className={`h-1.5 rounded-full ${i === index ? 'w-5 bg-brand' : 'w-1.5 bg-dot'}`}
          />
        ))}
      </View>
    </View>
  );
}

function BannerCard({ banner, width }: { banner: Banner; width: number }) {
  return (
    <LinearGradient
      colors={banner.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ width, minHeight: 158, padding: 22, overflow: 'hidden' }}
    >
      <View className="absolute -right-8 -top-6 opacity-90">
        <BrandRings size={180} withStream />
      </View>

      <View>
        <View className="self-start rounded-full bg-white/20 px-2.5 py-1">
          <AppText weight="bold" className="-mr-px text-[10.5px] tracking-[1px] text-white">
            {banner.tag}
          </AppText>
        </View>
        <AppText weight="extrabold" className="mt-3 max-w-[210px] text-2xl leading-8 text-white">
          {banner.title}
        </AppText>
        <AppText className="mt-1.5 text-[12.5px] text-white/90">{banner.sub}</AppText>
      </View>
    </LinearGradient>
  );
}
