// MSIHC Rules, 1989. Quantities in tonnes: [name, column 3, column 4].
// null = the Schedule gives no column 4 figure.
// Source: consolidated copy up to the amendment of 19 January 2000 (Telangana High Court).

// Schedule 3 (process sites), Part I, serials 1 to 179.
const KG = (kg) => kg / 1000;
const g1 = [
  ["Aldicarb",100],["4-Aminodiphenyl",1],["Amiton",1],["Anabasine",100],["Arsenic pentoxide, arsenic (V) acid and salts",500],
  ["Arsenic trioxide, arsenious (III) acid and salts",100],["Arsine (arsenic hydride)",10],["Azinphos-ethyl",100],["Azinphos-methyl",100],["Benzidine",1],
  ["Benzidine salts",1],["Beryllium (powders, compounds)",10],["Bis (2-chloroethyl) sulphide",1],["Bis (chloromethyl) ether",1],["Carbofuran",100],
  ["Carbophenothion",100],["Chlorfenvinphos",100],["4-(Chloroformyl) morpholine",1],["Chloromethyl methyl ether",1],["Cobalt (metal, oxides, carbonates, sulphides, as powders)",1000],
  ["Crimidine",100],["Cyanthoate",100],["Cycloheximide",100],["Demeton",100],["Dialifos",100],
  ["OO-Diethyl S-ethylsulphinylmethyl phosphorothioate",100],["OO-Diethyl S-ethylsulphonylmethyl phosphorothioate",100],["OO-Diethyl S-ethylthiomethyl phosphorothioate",100],["OO-Diethyl S-isopropylthio-methyl phosphorodithioate",100],["OO-Diethyl S-propylthiomethyl phosphorodithioate",100],
  ["Dimefox",100],["Dimethylcarbamoyl chloride",1],["Dimethylnitrosamine",1],["Dimethyl phosphoramido-cyanidic acid",1000],["Diphacinone",100],
  ["Disulfoton",100],["EPN",100],["Ethion",100],["Fensulfothion",100],["Fluenetil",100],
  ["Fluoroacetic acid",1],["Fluoroacetic acid, salts",1],["Fluoroacetic acid, esters",1],["Fluoroacetic acid, amides",1],["4-Fluorobutyric acid",1],
  ["4-Fluorobutyric acid, salts",1],["4-Fluorobutyric acid, esters",1],["4-Fluorobutyric acid, amides",1],["4-Fluorocrotonic acid",1],["4-Fluorocrotonic acid, salts",1],
  ["4-Fluorocrotonic acid, esters",1],["4-Fluorocrotonic acid, amides",1],["4-Fluoro-2-hydroxybutyric acid",1],["4-Fluoro-2-hydroxybutyric acid, salts",1],["4-Fluoro-2-hydroxybutyric acid, esters",1],
  ["4-Fluoro-2-hydroxybutyric acid, amides",1],["Glycolonitrile (hydroxyacetonitrile)",100],["1,2,3,7,8,9-Hexachlorodibenzo-p-dioxin",100],["Hexamethylphosphoramide",1],["Hydrogen selenide",10],
  ["Isobenzan",100],["Isodrin",100],["Juglone (5-hydroxynaphthalene-1,4-dione)",100],["4,4'-Methylenebis (2-chloroaniline)",10],["Methyl isocyanate",150,150],
  ["Mevinphos",100],["2-Naphthylamine",1],["Nickel (metal, oxides, carbonates, sulphide, as powders)",1000],["Nickel tetracarbonyl",10],["Oxydisulfoton",100],
  ["Oxygen difluoride",10],["Paraoxon (diethyl 4-nitrophenyl phosphate)",100],["Parathion",100],["Parathion-methyl",100],["Pentaborane",100],
  ["Phorate",100],["Phosacetim",100],["Phosgene (carbonyl chloride)",750,750],["Phosphamidon",100],["Phosphine (hydrogen phosphide)",100],
  ["Promurit",100],["1,3-Propanesultone",1],["1-Propen-2-chloro-1,3-diol diacetate",10],["Pyrazoxon",100],["Selenium hexafluoride",10],
  ["Sodium selenite",100],["Stibine (antimony hydride)",100],["Sulfotep",100],["Sulphur dichloride",1000],["Tellurium hexafluoride",100],
  ["TEPP",100],["2,3,7,8-Tetrachlorodibenzo-p-dioxin (TCDD)",1],["Tetramethylenedisulphotetramine",1],["Thionazin",100],["Tirpate",100],
  ["Trichloromethanesulphonyl chloride",100],["1-Tri (cyclohexyl) stannyl-1H-1,2,4-triazole",100],["Triethylenemelamine",10],["Warfarin",100],
].map(([n, c3, c4]) => [n, KG(c3), c4 ? KG(c4) : null]);

const g234 = [
  // Group 2, toxic
  ["Acetone cyanohydrin",200],["Acrolein (2-propenal)",20,200],["Acrylonitrile",20,200],["Allyl alcohol",200],["Allylamine",200],
  ["Ammonia",50,500],["Bromine",40],["Carbon disulphide",20,200],["Chlorine",10,25],["Diphenyl methane di-isocyanate (MDI)",20,50],
  ["Ethylene dibromide (1,2-dibromoethane)",5,50],["Ethyleneimine",50,50],["Formaldehyde (concentration 90% or more)",5],["Hydrogen chloride (liquefied gas)",25,250],["Hydrogen cyanide",5,20],
  ["Hydrogen fluoride",5,50],["Hydrogen sulphide",5,50],["Methyl bromide (bromomethane)",20,200],["Nitrogen oxides",50],["Propyleneimine",50],
  ["Sulphur dioxide",20,250],["Sulphur trioxide",15,75],["Tetraethyl lead",5],["Tetramethyl lead",5,200],["Toluene di-isocyanate (TDI)",10,100],
  // Group 3, highly reactive
  ["Acetylene (ethyne)",5],["Ammonium nitrate",350,2500],["Ammonium nitrate fertiliser",1250],["2,2-Bis (tert-butylperoxy) butane (70% or more)",5],["1,1-Bis (tert-butylperoxy) cyclohexane (80% or more)",5],
  ["tert-Butyl peroxyacetate (70% or more)",5],["tert-Butyl peroxy isobutyrate (80% or more)",5],["tert-Butyl peroxy isopropyl carbonate (80% or more)",5],["tert-Butyl peroxy maleate (80% or more)",5],["tert-Butyl peroxy pivalate (77% or more)",50],
  ["Dibenzyl peroxydicarbonate (90% or more)",5],["Di-sec-butyl peroxydicarbonate (80% or more)",5],["Diethyl peroxydicarbonate (30% or more)",50],["2,2-Dihydroperoxypropane (30% or more)",5],["Di-isobutyryl peroxide (50% or more)",50],
  ["Di-n-propyl peroxydicarbonate (80% or more)",5],["Ethylene oxide",5,50],["Ethyl nitrate",50],["3,3,6,6,9,9-Hexamethyl-1,2,4,5-tetroxacyclononane (75% or more)",50],["Hydrogen",2,50],
  ["Liquid oxygen",200,200],["Methyl ethyl ketone peroxide (60% or more)",5],["Methyl isobutyl ketone peroxide (60% or more)",50],["Peracetic acid (60% or more)",50],["Propylene oxide",5,50],
  ["Sodium chlorate",25],
  // Group 4, explosive
  ["Barium azide",0.1],["Bis (2,4,6-trinitrophenyl) amine",50],["Chlorotrinitrobenzene",50],["Cellulose nitrate (12.6% nitrogen or more)",50],["Cyclotetramethylenetetranitramine",50],
  ["Cyclotrimethylenetrinitramine",50],["Diazodinitrophenol",10],["Diethylene glycol dinitrate",10],["Dinitrophenol, salts",50],["Ethylene glycol dinitrate",10],
  ["1-Guanyl-4-nitrosaminoguanyl-1-tetrazene",0.1],["2,2,4,4,6,6-Hexanitrostilbene",50],["Hydrazine nitrate",50],["Lead azide",0.1],["Lead styphnate",0.1],
  ["Mercury fulminate",0.1],["N-Methyl-N,2,4,6-tetranitroaniline",50],["Nitroglycerine",10,10],["Pentaerythritol tetranitrate",50],["Picric acid (2,4,6-trinitrophenol)",50],
  ["Sodium picramate",50],["Styphnic acid (2,4,6-trinitroresorcinol)",50],["1,3,5-Triamino-2,4,6-trinitrobenzene",50],["Trinitroaniline",50],["2,4,6-Trinitroanisole",50],
  ["Trinitrobenzene",50],["Trinitrobenzoic acid",50],["Trinitrocresol",50],["2,4,6-Trinitrophenetole",50],["2,4,6-Trinitrotoluene (TNT)",50,50],
].map(([n, c3, c4]) => [n, c3, c4 ?? null]);

export const processNamed = [...g1, ...g234];

export const processClasses = [
  ["Flammable gases", 15, 200],
  ["Extremely flammable liquids", 1000, 5000],
  ["Very highly flammable liquids", 1500, 10000],
  ["Highly flammable liquids kept liquid under pressure", 25, 200],
  ["Highly flammable liquids", 2500, 20000],
  ["Flammable liquids", 5000, 50000],
];

// Schedule 2 (isolated storage), serials 1 to 30. The scan prints "501" for
// ethylene oxide, column 4; 50 is used, matching Schedule 3.
export const storageNamed = [
  ["Acrylonitrile",350,5000],["Ammonia",60,600],["Ammonium nitrate",350,2500],["Ammonium nitrate fertiliser",1250,10000],["Chlorine",10,25],
  ["Liquid oxygen",200,2000],["Sodium chlorate",25,250],["Sulphur dioxide",20,500],["Sulphur trioxide",15,100],["Carbonyl chloride (phosgene)",0.75,0.75],
  ["Hydrogen sulphide",5,50],["Hydrogen fluoride",4,50],["Hydrogen cyanide",5,50],["Carbon disulphide",20,200],["Bromine",50,500],
  ["Ethylene oxide",5,50],["Propylene oxide",5,50],["Acrolein (2-propenal)",20,200],["Methyl bromide (bromomethane)",20,200],["Methyl isocyanate",0.15,0.15],
  ["Tetraethyl lead or tetramethyl lead",5,50],["Ethylene dibromide (1,2-dibromoethane)",5,50],["Hydrogen chloride (liquefied gas)",25,250],["Diphenyl methane di-isocyanate (MDI)",20,200],["Toluene di-isocyanate (TDI)",10,100],
];

export const storageClasses = [
  ["Flammable gases (hydrogen included)", 50, 300],
  ["Extremely flammable liquids", 5000, 50000],
  ["Very highly flammable liquids", 7000, 7000],
  ["Highly flammable liquids", 10000, 10000],
  ["Flammable liquids", 15000, 100000],
];
