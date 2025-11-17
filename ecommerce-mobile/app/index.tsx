import { View, Text, FlatList } from 'react-native';
import products from '../assets/products.json';
import ProductListItem from '../components/ProductListItem';
import { Button, ButtonText } from '@/components/ui/button';

export default function HomeScreen() {
  return (
    <Button className="bg-blue-500 p-4 rounded">
      <ButtonText>Press me!</ButtonText>
    </Button>
  );
  // return (
  //   <FlatList
  //     data={products}
  //     renderItem={({item}) => <ProductListItem product={item} />} 
  //   />
  // );
}

