"use client";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { onFormError } from "@/utils/methods";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import { toast } from "react-toastify";
import { AddHotelForm, AddHotelSchema } from "@/schema/addhotel";
import { TextInput } from "../inputfields/textinput";
import { Select } from "../inputfields/select";
import { TaxtAreaInput } from "../inputfields/textareainput";
import { TimeInput } from "../inputfields/timeinput";
import { DateInput } from "../inputfields/dateinput";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button } from "antd";

type HotelFormProps = {
  initialData?: Partial<AddHotelForm>;
  hotelId?: string;
  isEdit?: boolean;
};

const HotelForm = ({ initialData, hotelId, isEdit = false }: HotelFormProps) => {
  const router = useRouter();
  const methods = useForm<AddHotelForm>({
    resolver: valibotResolver(AddHotelSchema),
    defaultValues: initialData || {
      floors: [{ floorNumber: 0, startRoomNumber: "", endRoomNumber: "", totalRooms: 0 }],
      totalFloors: 1,
      status: "ACTIVE",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: "floors",
  });

  type HotelResponse = {
    id: string;
    name: string;
  };

  const saveHotel = useMutation({
    mutationKey: isEdit ? ["updateHotel", hotelId] : ["createHotel"],
    mutationFn: async (data: AddHotelForm) => {
      const mutation = isEdit
        ? `mutation UpdateHotel($id: String!, $inputType: UpdateHotelInput!) {
            updateHotel(id: $id, inputType: $inputType) {
              id
              name
            }
          }`
        : `mutation CreateHotel($inputType: CreateHotelInput!) {
            createHotel(inputType: $inputType) {
              id
              name
            }
          }`;

      const variables = isEdit
        ? {
            id: hotelId,
            inputType: {
              name: data.name,
              location: data.location,
              address: data.address,
              city: data.city,
              state: data.state,
              pincode: data.pincode,
              contact1: data.contact1,
              contact2: data.contact2,
              email: data.email,
              website: data.website,
              logo: data.logo,
              registrationNumber: data.registrationNumber,
              gstNumber: data.gstNumber,
              totalFloors: data.totalFloors,
              floors: data.floors,
              starRating: data.starRating,
              amenities: data.amenities,
              checkInTime: data.checkInTime,
              checkOutTime: data.checkOutTime,
              description: data.description,
              ownerName: data.ownerName,
              ownerContact: data.ownerContact,
              managerName: data.managerName,
              managerContact: data.managerContact,
              licenseNumber: data.licenseNumber,
              licenseExpiryDate: data.licenseExpiryDate,
              fireNOC: data.fireNOC,
              policeClearance: data.policeClearance,
              status: data.status,
            },
          }
        : {
            inputType: {
              name: data.name,
              location: data.location,
              address: data.address,
              city: data.city,
              state: data.state,
              pincode: data.pincode,
              contact1: data.contact1,
              contact2: data.contact2,
              email: data.email,
              website: data.website,
              logo: data.logo,
              registrationNumber: data.registrationNumber,
              gstNumber: data.gstNumber,
              totalFloors: data.totalFloors,
              floors: data.floors,
              starRating: data.starRating,
              amenities: data.amenities,
              checkInTime: data.checkInTime,
              checkOutTime: data.checkOutTime,
              description: data.description,
              ownerName: data.ownerName,
              ownerContact: data.ownerContact,
              managerName: data.managerName,
              managerContact: data.managerContact,
              licenseNumber: data.licenseNumber,
              licenseExpiryDate: data.licenseExpiryDate,
              fireNOC: data.fireNOC,
              policeClearance: data.policeClearance,
              status: data.status,
            },
          };

      const response = await ApiCall({
        query: mutation,
        variables,
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      const responseKey = isEdit ? "updateHotel" : "createHotel";
      if (!(response.data as Record<string, unknown>)[responseKey]) {
        throw new Error("Value not found in response");
      }
      return (response.data as Record<string, unknown>)[responseKey] as HotelResponse;
    },

    onSuccess: () => {
      toast.success(`Hotel ${isEdit ? "updated" : "created"} successfully!`);
      router.push("/admin/hotel");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const statusOptions = [
    { label: "Active", value: "ACTIVE" },
    { label: "Inactive", value: "INACTIVE" },
    { label: "Under Renovation", value: "RENOVATION" },
    { label: "Pending Approval", value: "PENDING" },
  ];

  const starRatingOptions = [
    { label: "1 Star", value: "1" },
    { label: "2 Star", value: "2" },
    { label: "3 Star", value: "3" },
    { label: "4 Star", value: "4" },
    { label: "5 Star", value: "5" },
  ];

  const onSubmit = async (data: AddHotelForm) => {
    saveHotel.mutate(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit, onFormError)} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput<AddHotelForm>
              title="Hotel Name"
              required={true}
              name="name"
              placeholder="Enter hotel name"
            />

            <TextInput<AddHotelForm>
              title="Registration Number"
              required={true}
              name="registrationNumber"
              placeholder="Enter registration number"
            />

            <TextInput<AddHotelForm>
              title="Email"
              required={true}
              name="email"
              placeholder="hotel@example.com"
            />

            <TextInput<AddHotelForm>
              title="Website"
              name="website"
              placeholder="https://www.hotelwebsite.com"
            />

            <Select<AddHotelForm>
              title="Star Rating"
              name="starRating"
              options={starRatingOptions}
              placeholder="Select star rating"
            />

            <Select<AddHotelForm>
              title="Status"
              required={true}
              name="status"
              options={statusOptions}
              placeholder="Select status"
            />
          </div>

          <div className="mt-6">
            <TaxtAreaInput<AddHotelForm>
              title="Description"
              name="description"
              placeholder="Enter hotel description"
              required={false}
            />
          </div>
        </div>

        {/* Location Details */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Location Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <TextInput<AddHotelForm>
                title="Location/Area"
                required={true}
                name="location"
                placeholder="e.g., Near City Center, Beach Road"
              />
            </div>

            <div className="md:col-span-2">
              <TaxtAreaInput<AddHotelForm>
                title="Complete Address"
                required={true}
                name="address"
                placeholder="Enter complete address"
              />
            </div>

            <TextInput<AddHotelForm>
              title="City"
              required={true}
              name="city"
              placeholder="Enter city"
            />

            <TextInput<AddHotelForm>
              title="State"
              required={true}
              name="state"
              placeholder="Enter state"
            />

            <TextInput<AddHotelForm>
              title="Pincode"
              required={true}
              name="pincode"
              placeholder="Enter pincode"
              onlynumber={true}
              maxlength={6}
            />

            <TextInput<AddHotelForm>
              title="GST Number"
              name="gstNumber"
              placeholder="Enter GST number"
              maxlength={15}
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput<AddHotelForm>
              title="Primary Contact"
              required={true}
              name="contact1"
              placeholder="Enter primary contact"
              onlynumber={true}
              maxlength={10}
            />

            <TextInput<AddHotelForm>
              title="Secondary Contact"
              name="contact2"
              placeholder="Enter secondary contact"
              onlynumber={true}
              maxlength={10}
            />

            <TimeInput<AddHotelForm>
              title="Check-In Time"
              required={true}
              name="checkInTime"
              placeholder="Select check-in time"
            />

            <TimeInput<AddHotelForm>
              title="Check-Out Time"
              required={true}
              name="checkOutTime"
              placeholder="Select check-out time"
            />
          </div>
        </div>

        {/* Owner & Manager Details */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Owner & Manager Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput<AddHotelForm>
              title="Owner Name"
              required={true}
              name="ownerName"
              placeholder="Enter owner name"
            />

            <TextInput<AddHotelForm>
              title="Owner Contact"
              required={true}
              name="ownerContact"
              placeholder="Enter owner contact"
              onlynumber={true}
              maxlength={10}
            />

            <TextInput<AddHotelForm>
              title="Manager Name"
              name="managerName"
              placeholder="Enter manager name"
            />

            <TextInput<AddHotelForm>
              title="Manager Contact"
              name="managerContact"
              placeholder="Enter manager contact"
              onlynumber={true}
              maxlength={10}
            />
          </div>
        </div>

        {/* Legal & Compliance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Legal & Compliance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput<AddHotelForm>
              title="Tourism License Number"
              required={true}
              name="licenseNumber"
              placeholder="Enter license number"
            />

            <DateInput<AddHotelForm>
              title="License Expiry Date"
              required={true}
              name="licenseExpiryDate"
              placeholder="Select expiry date"
            />

            <TextInput<AddHotelForm>
              title="Fire NOC Certificate"
              name="fireNOC"
              placeholder="Enter Fire NOC number"
            />

            <TextInput<AddHotelForm>
              title="Police Clearance Certificate"
              name="policeClearance"
              placeholder="Enter certificate number"
            />
          </div>
        </div>

        {/* Floor & Room Configuration */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Floor & Room Configuration</h2>
          
          <div className="mb-6">
            <TextInput<AddHotelForm>
              title="Total Number of Floors"
              required={true}
              name="totalFloors"
              placeholder="Enter total floors"
              onlynumber={true}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Floor Details</h3>
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                onClick={() =>
                  append({ floorNumber: fields.length, startRoomNumber: "", endRoomNumber: "", totalRooms: 0 })
                }
                className="bg-blue-50 border-blue-300 text-blue-600"
              >
                Add Floor
              </Button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-semibold text-gray-700">Floor {index + 1}</h4>
                  {fields.length > 1 && (
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => remove(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <TextInput<AddHotelForm>
                    title="Floor Number"
                    required={true}
                    name={`floors.${index}.floorNumber`}
                    placeholder="e.g., 0, 1, 2"
                    onlynumber={true}
                  />

                  <TextInput<AddHotelForm>
                    title="Start Room Number"
                    required={true}
                    name={`floors.${index}.startRoomNumber`}
                    placeholder="e.g., 101"
                  />

                  <TextInput<AddHotelForm>
                    title="End Room Number"
                    required={true}
                    name={`floors.${index}.endRoomNumber`}
                    placeholder="e.g., 110"
                  />

                  <TextInput<AddHotelForm>
                    title="Total Rooms"
                    required={true}
                    name={`floors.${index}.totalRooms`}
                    placeholder="e.g., 10"
                    onlynumber={true}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Amenities & Facilities</h2>
          <TaxtAreaInput<AddHotelForm>
            title="Amenities"
            name="amenities"
            placeholder="e.g., WiFi, Parking, Restaurant, Swimming Pool, Gym, Conference Hall"
            required={false}
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={methods.formState.isSubmitting || saveHotel.isPending}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {saveHotel.isPending ? (isEdit ? "Updating..." : "Creating...") : (isEdit ? "Update Hotel" : "Create Hotel")}
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default HotelForm;
