import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Address {
  id: string;
  title: string; // e.g., "Home", "Work", "Office"
  fullName: string;
  phoneNumber: string;
  street: string;
  building?: string;
  floor?: string;
  apartment?: string;
  city: string;
  district: string;
  landmark?: string;
  isDefault: boolean;
}

interface AddressState {
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  getDefaultAddress: () => Address | undefined;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [
        // Mock data for demonstration
        {
          id: '1',
          title: 'Home',
          fullName: 'Customer Name',
          phoneNumber: '+966 50 123 4567',
          street: 'King Fahd Road',
          building: '123',
          floor: '5',
          apartment: '12',
          city: 'Riyadh',
          district: 'Al Olaya',
          landmark: 'Near Al Faisaliah Tower',
          isDefault: true,
        },
        {
          id: '2',
          title: 'Work',
          fullName: 'Customer Name',
          phoneNumber: '+966 50 123 4567',
          street: 'Prince Mohammed Bin Abdulaziz St',
          building: '456',
          floor: '3',
          apartment: '8',
          city: 'Riyadh',
          district: 'Al Malaz',
          landmark: 'Opposite to Riyadh Park',
          isDefault: false,
        },
      ],

      addAddress: (address) => {
        const newAddress: Address = {
          ...address,
          id: Date.now().toString(),
        };

        // If this is the first address or set as default, make it default
        const addresses = get().addresses;
        if (addresses.length === 0 || newAddress.isDefault) {
          set({
            addresses: [
              ...addresses.map((addr) => ({ ...addr, isDefault: false })),
              newAddress,
            ],
          });
        } else {
          set({ addresses: [...addresses, newAddress] });
        }
      },

      updateAddress: (id, updatedFields) => {
        set((state) => ({
          addresses: state.addresses.map((addr) =>
            addr.id === id ? { ...addr, ...updatedFields } : addr
          ),
        }));
      },

      removeAddress: (id) => {
        const addresses = get().addresses;
        const addressToRemove = addresses.find((addr) => addr.id === id);
        const remainingAddresses = addresses.filter((addr) => addr.id !== id);

        // If we're removing the default address and there are other addresses, make the first one default
        if (addressToRemove?.isDefault && remainingAddresses.length > 0) {
          remainingAddresses[0].isDefault = true;
        }

        set({ addresses: remainingAddresses });
      },

      setDefaultAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        }));
      },

      getDefaultAddress: () => {
        return get().addresses.find((addr) => addr.isDefault);
      },
    }),
    {
      name: 'address-storage',
    }
  )
);
