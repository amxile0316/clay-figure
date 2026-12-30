// Shared by the launcher, body solver and character library. A fitted card
// can reuse a solver input while carrying its own editable contour settings.
import {animeFit} from './anime.js'
import petiteRaw from '../survey/petite.raw.json' with {type:'json'}

export const petite={
  id:'asian',name:'Petite',thumb:'./thumbs/bodies/petite.webp',
  fit:'petite',recommendedFill:'realistic',outfit:['sandShorts','sandTop'],
  sourceRaw:petiteRaw,whiteness:.70,skinBodyDefinition:10,
  detail:{
    length:-57,abdomen:-22,
    survey:{
      neckLift:.6,shoulderLevel:3,throatTop:.6,throatBase:6.6,neckChest:10.2,collarChest:9.4,
      napeTop:-2.6,napeMid:10.3,napeBase:10.2,neckBack:6.1,napeSlope:12.5,trapezius:11.6,shoulderBlade:3.4
    }
  }
}

const anime={
  ...petite,id:'anime',base:petite.id,name:'Anime',thumb:'./thumbs/bodies/anime.webp',
  recommendedFill:'anime',face:'anime',drawingFit:true,
  detail:{
    ...petite.detail,survey:{...petite.detail.survey,...animeFit.survey},
    proportions:animeFit.proportions,localContours:animeFit.localContours
  },
  pose:animeFit.pose,angles:animeFit.angles,digits:animeFit.digits,
  outfit:['boots','choker','crossChain','plaidDress'],
  hair:{
    packageId:'shadow-blonde',color:'#ebd5c0',
    groom:{cut:'waves',density:16000,width:62,frizz:6,gloss:36,roots:41,tips:4,
      rootColor:'#211b17',rootLength:17,rootFeather:22}
  }
}

// Editable tape inputs in cm and three semantic controls. The fitter derives
// the body locally. Opening the card leaves all of the targets unpinned.
export const evan={
  id:'evan',name:'Evan',thumb:'./thumbs/bodies/evan.webp',recommendedFill:'realistic',
  measurements:{0:181,1:104,4:86,7:100,10:40,17:34,21:40,27:-.12,28:-1.76,29:.58},
  face:'neutral',faceValues:{faceWidth:32,temples:16,browHeight:-25,browDepth:48,browArch:-22,
    eyeSize:-13,eyeDepth:-14,eyeOpen:-9,noseWidth:19,noseLength:24,noseDepth:15,bridge:29,
    cheekVolume:-18,cheekbone:21,jawWidth:52,jawHeight:-29,chinWidth:37,chinLength:21,chinDepth:21,
    mouthWidth:18,upperLip:-15,lowerLip:-13},
  hair:{color:'#332720',groom:{cut:'sidePart'}},outfit:[]
}

// East Asian female study on the Asian base. Hair, outfit and face proportions
// are chips on top of the Petite fit; the solver inputs stay the shared base.
const jade={
  ...petite,id:'jade',base:petite.id,name:'东亚女性 Jade',thumb:'./thumbs/bodies/jade.webp',
  recommendedFill:'realistic',outfit:['sweater','pleats'],
  detail:{
    ...petite.detail,
    survey:{...petite.detail.survey,shoulderLevel:2,trapezius:10.5,neckChest:9.8}
  },
  face:'neutral',
  faceValues:{
    faceWidth:16,forehead:6,temples:8,browHeight:-2,browArch:-6,browDepth:-8,
    eyeSize:-2,eyeSpace:6,eyeTilt:12,eyeOpen:-6,eyeHeight:2,
    bridge:-10,noseWidth:4,noseLength:-8,noseDepth:-4,tipAngle:4,
    cheekbone:24,cheekHeight:12,cheekVolume:22,
    mouthWidth:6,upperLip:-6,lowerLip:4,cornerLift:2,
    jawWidth:16,jawHeight:-4,chinWidth:18,chinLength:-6,chinDepth:2
  },
  hair:{color:'#1b1817',groom:{cut:'waves',density:16000,width:62,frizz:5,gloss:38,roots:41,tips:4,
    rootColor:'#14110f',rootLength:17,rootFeather:22}}
}

// East Asian male study with its own tape inputs, fitted from the same
// studio solver as Evan. Measurements are centimetres and semantic controls.
export const asianMale={
  id:'asianMale',name:'亚洲男性',thumb:'./thumbs/bodies/asian-male.webp',recommendedFill:'realistic',
  measurements:{0:172,1:96,4:79,7:93,10:37.5,17:31.5,21:38,27:-.10,28:-1.55,29:.55},
  face:'neutral',faceValues:{
    faceWidth:26,forehead:4,temples:12,browHeight:-20,browArch:-16,browDepth:32,
    eyeSize:-10,eyeSpace:4,eyeTilt:12,eyeOpen:-8,eyeDepth:-12,
    bridge:16,noseWidth:14,noseLength:18,noseDepth:12,tipAngle:2,
    cheekbone:26,cheekVolume:-6,jawWidth:42,jawHeight:-22,chinWidth:30,chinLength:14,chinDepth:16,
    mouthWidth:14,upperLip:-10,lowerLip:-10
  },
  hair:{color:'#141210',groom:{cut:'sidePart'}},outfit:[]
}

export const builtInBodies=[petite,anime,evan,jade,asianMale]
