import { isContainSpace } from "@/utils/methods";
import {
  check,
  InferInput,
  minLength,
  object,
  string,
  pipe,
  array,
  minValue,
  number,
  email,
  optional,
  url,
} from "valibot";

const FloorSchema = object({
  floorNumber: pipe(
    number("Enter floor number"),
    minValue(0, "Floor number must be 0 or greater")
  ),
  startRoomNumber: pipe(
    string("Enter start room number"),
    minLength(1, "Start room number is required")
  ),
  endRoomNumber: pipe(
    string("Enter end room number"),
    minLength(1, "End room number is required")
  ),
  totalRooms: pipe(
    number("Enter total rooms"),
    minValue(1, "Must have at least 1 room")
  ),
});

const AddHotelSchema = object({
  name: pipe(
    string("Enter hotel name"),
    minLength(3, "Hotel name must be at least 3 characters")
  ),
  location: pipe(
    string("Enter hotel location"),
    minLength(5, "Location must be at least 5 characters")
  ),
  address: pipe(
    string("Enter complete address"),
    minLength(10, "Address must be at least 10 characters")
  ),
  city: pipe(
    string("Enter city"),
    minLength(2, "City name is required")
  ),
  state: pipe(
    string("Enter state"),
    minLength(2, "State name is required")
  ),
  pincode: pipe(
    string("Enter pincode"),
    minLength(6, "Pincode must be 6 digits"),
    check(isContainSpace, "Pincode cannot contain space.")
  ),
  contact1: pipe(
    string("Enter primary contact number"),
    minLength(10, "Contact number must be 10 digits"),
    check(isContainSpace, "Contact number cannot contain space.")
  ),
  contact2: optional(
    pipe(
      string("Enter secondary contact number"),
      minLength(10, "Contact number must be 10 digits")
    )
  ),
  email: pipe(
    string("Enter email address"),
    email("Please enter a valid email address")
  ),
  website: optional(
    pipe(
      string("Enter website URL"),
      url("Please enter a valid URL")
    )
  ),
  logo: optional(string("Upload hotel logo")),
  registrationNumber: pipe(
    string("Enter registration number"),
    minLength(5, "Registration number is required")
  ),
  gstNumber: optional(
    pipe(
      string("Enter GST number"),
      minLength(15, "GST number must be 15 characters")
    )
  ),
  totalFloors: pipe(
    number("Enter total number of floors"),
    minValue(1, "Hotel must have at least 1 floor")
  ),
  floors: array(FloorSchema, "Add floor details"),
  starRating: optional(
    pipe(
      number("Select star rating"),
      minValue(1, "Rating must be between 1 and 5")
    )
  ),
  amenities: optional(string("Enter amenities")),
  checkInTime: pipe(
    string("Enter check-in time"),
    minLength(1, "Check-in time is required")
  ),
  checkOutTime: pipe(
    string("Enter check-out time"),
    minLength(1, "Check-out time is required")
  ),
  description: optional(string("Enter hotel description")),
  ownerName: pipe(
    string("Enter owner name"),
    minLength(3, "Owner name must be at least 3 characters")
  ),
  ownerContact: pipe(
    string("Enter owner contact"),
    minLength(10, "Contact number must be 10 digits")
  ),
  managerName: optional(string("Enter manager name")),
  managerContact: optional(string("Enter manager contact")),
  licenseNumber: pipe(
    string("Enter tourism license number"),
    minLength(5, "License number is required")
  ),
  licenseExpiryDate: pipe(
    string("Enter license expiry date"),
    minLength(1, "License expiry date is required")
  ),
  fireNOC: optional(string("Fire NOC certificate number")),
  policeClearance: optional(string("Police clearance certificate")),
  status: pipe(string("Select hotel status")),
});

type AddHotelForm = InferInput<typeof AddHotelSchema>;
type FloorForm = InferInput<typeof FloorSchema>;

export { AddHotelSchema, type AddHotelForm, type FloorForm };
