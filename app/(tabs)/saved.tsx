import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Skeleton } from '../../components/ui/Skeleton';
import { Ionicons } from '@expo/vector-icons';

export default function SavedScreen() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('saved');

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>내 보관함</Text>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'progress' && styles.activeTab]}
            onPress={() => setActiveTab('progress')}
          >
            <Text style={[styles.tabText, activeTab === 'progress' && styles.activeTabText]}>
              진행중
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'saved' && styles.activeTab]}
            onPress={() => setActiveTab('saved')}
          >
            <Text style={[styles.tabText, activeTab === 'saved' && styles.activeTabText]}>
              관심 (6)
            </Text>
          </TouchableOpacity>
        </View>

        {/* List Content */}
        <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
          {/* Quick Info Box */}
          <View style={styles.infoBox}>
            <View style={styles.infoRow}>
              <Ionicons name="document-text-outline" size={20} color="#005bea" />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>내 정보 자동입력</Text>
                <Text style={styles.infoSub}>신청할 때 정보를 자동으로 채워드려요</Text>
              </View>
            </View>
          </View>

          {/* List Items */}
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <View key={item} style={styles.listItem}>
              {loading ? (
                <>
                  <Skeleton width={90} height={90} borderRadius={8} />
                  <View style={styles.listTextContainer}>
                    <Skeleton height={14} width="50%" />
                    <Skeleton height={18} width="80%" style={styles.mt4} />
                    <Skeleton height={14} width="30%" style={styles.mt8} />
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.listImagePlaceholder}>
                    <Image source={{ uri: `https://picsum.photos/seed/saved${item}/200/200` }} style={styles.listImage} />
                    <Ionicons name="heart" size={24} color="#FF3B30" style={styles.favoriteIcon} />
                  </View>
                  <View style={styles.listTextContainer}>
                    <Text style={styles.categoryText}>
                      {item === 1 ? '서울, 강남' : item === 2 ? '인천, 송도' : '서울, 홍대'}
                    </Text>
                    <Text style={styles.listTitle} numberOfLines={2}>
                      {item === 1 ? '아티스널 커피 테이스팅 2인' : 
                       item === 2 ? '오가닉 샐러드 바 & 프레쉬 주스' : '프리미엄 헤드 스파 & 두피 케어'}
                    </Text>
                    <Text style={styles.deadlineText}>D-2 마감</Text>
                  </View>
                </>
              )}
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAED',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#005bea',
  },
  tabText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#005bea',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#F8F9FA',
  },
  infoBox: {
    backgroundColor: '#E6EFFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTextContainer: {
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#005bea',
  },
  infoSub: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  listImagePlaceholder: {
    width: 90,
    height: 90,
    backgroundColor: '#F2F4F8',
    borderRadius: 8,
    position: 'relative',
  },
  listImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  favoriteIcon: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  listTextContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginTop: 4,
    lineHeight: 22,
  },
  deadlineText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF3B30',
    marginTop: 8,
  },
  mt4: {
    marginTop: 4,
  },
  mt8: {
    marginTop: 8,
  },
});
