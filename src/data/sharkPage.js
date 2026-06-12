import heroVideo from '../components/Media/byd-shark-dvc-6.webm'
import transparentCar from '../components/Media/transparent-car.jpeg'
import truckBoat from '../components/Media/truck-boat.jpeg'
import truckSide from '../components/Media/Truck2.jpeg'
import truckCabin from '../components/Media/Truck4.jpeg'
import truckBack from '../components/Media/Truckback.jpeg'
import truckCamp from '../components/Media/truckcamp.jpeg'
import truckInteriorOne from '../components/Media/Truckint1.jpeg'
import truckIpadTwo from '../components/Media/truckipad2.jpeg'
import whiteFront from '../components/Media/white.webp'
import sliderOne from '../components/Media/slider1.jpeg'
import sliderTwo from '../components/Media/slider2.jpeg'
import sliderThree from '../components/Media/slider3.jpeg'
import sliderFour from '../components/Media/slider4.jpeg'

export const media = {
  heroVideo,
  truckSide,
  truckCabin,
  truckCamp,
  whiteFront,
}

export const navGroups = [
  { label: 'About Us', items: ['ABOUT BYD', 'SUSTAINABILITY'] },
  { label: 'Vehicles', items: ['Atto 2', 'Atto 3', 'Seal', 'SEALION 7', 'Shark 6'] },
  { label: 'Technology', items: ['New Energy Vehicles', 'Plug-in Hybrid Electric Vehicles'] },
  { label: 'Experience', items: ['BYD Locations', 'BYD Charging', 'Savings Calculator', 'Contact Us'] },
]

export const heroActions = ['Express Your Interest', 'Test Drive', 'Book Now']

export const stats = [
  { eyebrow: 'UP TO', value: '800km', label: 'Combined Range' },
  { eyebrow: 'AS FAST AS', value: '5.7 sec', label: '0 - 100 km/h' },
  { eyebrow: 'POWER', value: '436 HP & 650 NM', label: 'Torque' },
]

export const dimensions = [
  { label: 'Overall length', value: '5,457 (mm)' },
  { label: 'Overall width', value: '1,971 (mm)' },
  { label: 'Overall height', value: '1,925 (mm)' },
  { label: 'Wheel base', value: '2,920 (mm)' },
]

export const featureBands = [
  {
    title: 'PHEV with Super Dual Mode Off-Road Platform',
    kicker: 'Electric range of NEDC 100 KMs',
    bullets: ['60L of fuel tank for the ICE engine', 'Combined range of 800 KMs'],
    body: 'The Super Dual Mode Off-Road Platform, developed by BYD, is a specialised off-road plug-in hybrid platform. It combines a ladder frame chassis, an off-road hybrid architecture, and a high-performance chassis to deliver a balance of powerful off-roading capabilities, vehicle safety, and energy efficiency.',
    mediaLabel: 'super-dual-mode platform image',
    mediaSrc: transparentCar,
    mediaFit: 'cover',
    mediaPosition: 'center',
  },
  {
    title: 'AWD with Offroad Capability',
    kicker: '',
    bullets: [],
    body: 'Drivetrain modes such as Mud, Snow & Sand for complete authority over all terrain, 31 degrees of approach angle, 19.3 of departure angle, 17 degrees of ramp-over angle with 230mm ground clearance and 700mm wading depth makes the Shark6 PHEV a perfect candidate for off-roading. Advanced features like VDC (Vehicle Dynamic Control), HHC (Hill Hold Control), HDC (Hill Descent Control), TSM (Trailer Stability Control) make all your adventures easy. Tow your world with Shark 6 PHEV - 2,500 kg of pure power for camping, caravanning, or boating adventures.',
    mediaLabel: 'off-road capability image',
    mediaSrc: truckBoat,
    mediaFit: 'cover',
    mediaPosition: 'center',
  },
  {
    title: 'Safe & Secure',
    kicker: '',
    bullets: [],
    body: 'Child presence detection. 7 SRS airbags - Front, side (front & rear), side curtain (front & rear). ISOFIX child restraint anchorage points (outer rear seats). Automatic Emergency Braking (AEB) Lane Departure Warning (LDW) Lane Departure Prevention (LDP) Emergency Lane Keeping Assist (ELKA) Front Collision Warning (FCW) Rear Collision Warning (RCW) Blind Spot Detection (BSD).',
    mediaLabel: 'safety cabin image',
    mediaSrc: truckInteriorOne,
    mediaFit: 'cover',
    mediaPosition: 'center',
  },
]

export const capabilitySlides = [
  { title: '360 Degree Camera', label: 'camera view image', mediaSrc: truckIpadTwo },
  { title: 'Intelligent cockpit system 15.6" LCD', label: 'cockpit screen image', mediaSrc: truckCabin },
  { title: '2,500kg', subtitle: 'of towing', label: 'towing image', mediaSrc: truckBoat },
  {
    title: 'V2L function',
    body: '"Vehicle-to-Load" (V2L) capability. Vehicle\'s battery can be used as a power source for external devices.',
    label: 'vehicle-to-load image',
    mediaSrc: truckBack,
  },
]

export const techSlides = [
  {
    title: 'Electric Hybrid',
    body: "The world's first longitudinal EHS drive assembly.",
    label: 'hybrid assembly image',
    mediaSrc: sliderOne,
  },
  {
    title: 'Innovation',
    body: 'Cell to Chassis technology increases rigidity by 22%.',
    label: 'cell to chassis image',
    mediaSrc: sliderTwo,
  },
  {
    title: 'Set Free',
    body: 'High strength steel underbody protection plate.',
    label: 'underbody protection image',
    mediaSrc: sliderThree,
  },
  {
    title: 'Off-road chassis',
    body: 'Long travel double wishbone suspension stabilises Shark 6 around corners.',
    label: 'off-road chassis image',
    mediaSrc: sliderFour,
  },
]
