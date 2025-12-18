import { Injectable } from '@angular/core';
import { Property } from '../interfaces/property';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private properties: Property[] = [
    {
      id: 1,
      title: '3-комн. квартира в новостройке',
      type: 'apartment',
      price: 10500000,
      area: 85,
      rooms: 3,
      floor: 5,
      totalFloors: 12,
      address: 'ул. Ленина, 15',
      city: 'Курган',
      district: 'Центральный',
      description: 'Просторная 3-комнатная квартира в новом жилом комплексе с закрытой территорией. Панорамные окна, вид на парк. Чистовая отделка. Возможна ипотека.',
      images: [
        'https://70.img.avito.st/image/1/1.WklRlba59qBnInStaYxOT1Y09KbvNHS2Zzn0ouMg8qI.1Fn8DmV9gMXwMy8aZRLOhwG5EgSKJzS4iKvSCV6uUnc',
        'https://20.img.avito.st/image/1/1.JPO_Wba5iBqJ7goX-xU38LX4ihwB-AoMifWKGA3sjBg.h9wPp9FyV9qYN6OUW6KtSDeiSy9TH3drmXCVIh_MhSQ?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ==',
        'https://20.img.avito.st/image/1/1.-VIDvra5Vbs1Cde2faXFVQQfV729H9etNRJXubELUbk.RSLR0EN0_OPO5vU2SbOjj9I5BDfP_ZdHuqFqw-L-0D0?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ=='
      ],
      features: ['Панорамные окна', 'Тёплые полы', 'Кондиционер', 'Встроенная кухня', 'Санузел с окном'],
      yearBuilt: 2023,
      condition: 'new',
      hasBalcony: true,
      hasParking: true,
      hasElevator: true,
      isFavorite: false,
      agent: {
        name: 'Виктория Першина',
        phone: '+7 (495) 123-45-67',
        email: 'anna@dom.ru',
        photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
      }
    },
    {
      id: 2,
      title: 'Коттедж',
      type: 'house',
      price: 28500000,
      area: 150,
      rooms: 4,
      address: 'пос. Лесной, 25',
      city: 'Курганская область',
      district: 'Увал',
      description: 'Просторный коттедж на охраняемой территории. Собственный участок 10 соток, гараж на 2 машины. Камин, сауна, летняя веранда.',
      images: [
        'https://30.img.avito.st/image/1/1.S4TE4ba5523yVmVg3tg3gZxA5Wt6QGV78k3lb3ZU428.g1uzMoZMs2kY1VUPeOBDeFlsxDb6r3b7ZdNhxzX35_4?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ==',
        'https://40.img.avito.st/image/1/1.oY3_sra5DWTJBY9psdTQi6cTD2JBE49yyR4PZk0HCWY.G5cubdplPCjpEdjAkg634STuWnje1ZAEBgpI2lbBYaM'
      ],
      features: ['Собственный участок', 'Гараж на 2 авто', 'Камин', 'Сауна', 'Летняя веранда', 'Охраняемая территория'],
      yearBuilt: 2018,
      condition: 'secondary',
      hasBalcony: false,
      hasParking: true,
      hasElevator: false,
      isFavorite: false,
      agent: {
        name: 'Дмитрий Петров',
        phone: '+7 (495) 234-56-78',
        email: 'dmitry@dom.ru',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      }
    },
    {
      id: 3,
      title: 'Студия в центре',
      type: 'apartment',
      price: 3500000,
      area: 35,
      rooms: 1,
      floor: 3,
      totalFloors: 5,
      address: 'ул. Томина, 110',
      city: 'Курган',
      district: 'Центральный',
      description: 'Уютная студия в центре. Евроремонт, мебель и техника входят в стоимость. Идеально для инвестиций или жизни.',
      images: [
        'https://50.img.avito.st/image/1/1.M8_gtra5nybWAR0riuod4ZwXnSBeFx0w1hqdJFIDmyQ.oXHWgxGY0T2OR_CR6zxMDI5NQQzRs-4KZMkuKN4so0s'
      ],
      features: ['Евроремонт', 'Мебель и техника', 'Высокие потолки', 'Ремонт под ключ', 'Метро 5 мин'],
      yearBuilt: 2020,
      condition: 'secondary',
      hasBalcony: true,
      hasParking: false,
      hasElevator: true,
      isFavorite: false,
      agent: {
        name: 'Мария Сидорова',
        phone: '+7 (495) 345-67-89',
        email: 'maria@dom.ru',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
      }
    },
    {
      id: 4,
      title: 'Коммерческое помещение',
      type: 'commercial',
      price: 42000000,
      area: 120,
      rooms: 1,
      address: 'ул. Наваторов, 45',
      city: 'Курган',
      district: 'Восточный',
      description: 'Готовое коммерческое помещение на первой линии. Высокая проходимость, отдельный вход, ремонт под офис или магазин.',
      images: [
        'https://00.img.avito.st/image/1/1.uzRbRba5F91t8pXQIUulZg7kFdvl5JXLbekV3-nwE98.-KSPVxiKOMv1Wne9ks8FojPoHCIgCXBybIciOHu2gDc?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ=='
      ],
      features: ['Первая линия', 'Отдельный вход', 'Высокая проходимость', 'Ремонт под ключ', 'Парковка', 'Витринные окна'],
      yearBuilt: 2015,
      condition: 'secondary',
      hasBalcony: false,
      hasParking: true,
      hasElevator: true,
      isFavorite: false,
      agent: {
        name: 'Сергей Кузнецов',
        phone: '+7 (495) 456-78-90',
        email: 'sergey@dom.ru',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
      }
    },
    {
      id: 5,
      title: '2-комн. квартира с ремонтом',
      type: 'apartment',
      price: 7700000,
      area: 65,
      rooms: 2,
      floor: 7,
      totalFloors: 9,
      address: 'ул. Коли Мяготина, 66',
      city: 'Курган',
      district: 'Центральный',
      description: 'Светлая 2-комнатная квартира с современным ремонтом. Кухня-гостиная, раздельные комнаты. Район с развитой инфраструктурой.',
      images: [
        'https://10.img.avito.st/image/1/1.nmuPcba5MoK5xrCPv2-3TNXQMIQx0LCUud0wgD3ENoA.wAGZYLeQ4r7j8z8GNCrVeqT6463zBJQQw2q7Oa2jaPA?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ=='
      ],
      features: ['Современный ремонт', 'Кухня-гостиная', 'Лоджия', 'Кондиционер', 'Встроенные шкафы'],
      yearBuilt: 2010,
      condition: 'secondary',
      hasBalcony: true,
      hasParking: false,
      hasElevator: true,
      isFavorite: false,
      agent: {
        name: 'Елена Васильева',
        phone: '+7 (495) 567-89-01',
        email: 'elena@dom.ru',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face'
      }
    },
    {
      id: 6,
      title: 'Участок под ИЖС',
      type: 'land',
      price: 3500000,
      area: 800,
      rooms: 0,
      address: 'с. Варгаши, уч. 15',
      city: 'Курганская область',
      district: 'Варгаши',
      description: 'Участок 8 соток в живописном месте. Все коммуникации по границе, хороший подъезд, развитая инфраструктура поселка.',
      images: [
        'https://20.img.avito.st/image/1/1.OOwaira5lAUsPRYIZp4qiUQrlgOkKxYTLCaWB6g_kAc.59nbtu0UR_ruGglzCna8wDXVpVO2QrjKZPFaytxc5UY?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ=='
      ],
      features: ['Все коммуникации', 'Хороший подъезд', 'Охраняемый посёлок', 'Рядом лес', 'Возможен trade-in'],
      condition: 'new',
      hasBalcony: false,
      hasParking: false,
      hasElevator: false,
      isFavorite: false,
      agent: {
        name: 'Андрей Николаев',
        phone: '+7 (495) 678-90-12',
        email: 'andrey@dom.ru',
        photo: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face'
      }
    }
  ];

  getProperties(): Property[] {
    return this.properties;
  }

  getPropertyById(id: number): Property | undefined {
    return this.properties.find(property => property.id === id);
  }

  getPropertiesByType(type: string): Property[] {
    return this.properties.filter(property => property.type === type);
  }

  searchProperties(query: string): Property[] {
    if (!query.trim()) return this.properties;
    
    const lowerQuery = query.toLowerCase();
    return this.properties.filter(property => 
      property.title.toLowerCase().includes(lowerQuery) ||
      property.address.toLowerCase().includes(lowerQuery) ||
      property.district.toLowerCase().includes(lowerQuery) ||
      property.description.toLowerCase().includes(lowerQuery) ||
      property.features.some(feature => feature.toLowerCase().includes(lowerQuery))
    );
  }
}