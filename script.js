// Word list - 5-letter words
const WORD_LIST = [
    'ABOVE', 'ACORN', 'ADAPT', 'ADOBE', 'ADULT', 'AFTER', 'AGENT', 'AGILE', 'ALBUM', 'ALERT',
    'ALIEN', 'ALIKE', 'ALIVE', 'ALLOW', 'ALONE', 'ALONG', 'ALTER', 'AMBER', 'AMONG', 'ANGEL',
    'ANGER', 'ANGLE', 'ANGRY', 'ANIME', 'APPLE', 'APPLY', 'APRON', 'ARENA', 'ARGUE', 'ARISE',
    'AROMA', 'ARRAY', 'ARTSY', 'ASIDE', 'ASSET', 'AUDIO', 'AUDIT', 'AVOID', 'AWARD', 'AWARE',
    'BADGE', 'BASIC', 'BEACH', 'BEARD', 'BEAST', 'BEGIN', 'BEING', 'BELLY', 'BELOW', 'BENCH',
    'BILLY', 'BIRTH', 'BLACK', 'BLADE', 'BLAME', 'BLANK', 'BLAST', 'BLEND', 'BLESS', 'BLIND',
    'BLINK', 'BLISS', 'BLOCK', 'BLOOD', 'BLOOM', 'BLOWN', 'BLUES', 'BLUNT', 'BLUSH', 'BOARD',
    'BOAST', 'BONUS', 'BOOST', 'BOOTH', 'BRAIN', 'BRAKE', 'BRAND', 'BRASS', 'BRAVE', 'BREAD',
    'BREAK', 'BREED', 'BRICK', 'BRIDE', 'BRIEF', 'BRINE', 'BRING', 'BRINK', 'BRISK', 'BROAD',
    'BROKE', 'BROWN', 'BRUSH', 'BUDDY', 'BUILD', 'BUILT', 'BULKY', 'BUNCH', 'BURST', 'CABIN',
    'CABLE', 'CAFÉ', 'CAMEL', 'CAMEO', 'CANAL', 'CANDY', 'CANOE', 'CANON', 'CAPER', 'CARAT',
    'CARGO', 'CAROL', 'CARRY', 'CARVE', 'CASED', 'CASTE', 'CATCH', 'CAUSE', 'CEDAR', 'CHAIN',
    'CHAIR', 'CHALK', 'CHAMP', 'CHANT', 'CHAOS', 'CHARM', 'CHART', 'CHASE', 'CHEAP', 'CHECK',
    'CHEEK', 'CHEER', 'CHESS', 'CHEST', 'CHICK', 'CHIDE', 'CHIEF', 'CHILD', 'CHILL', 'CHIME',
    'CHINA', 'CHIRP', 'CHIVE', 'CHOIR', 'CHOKE', 'CHORD', 'CHORE', 'CHOSE', 'CHUCK', 'CHUMP',
    'CHUNK', 'CHURN', 'CHUTE', 'CIDER', 'CIGAR', 'CINCH', 'CIRCA', 'CIVIC', 'CIVIL', 'CLAIM',
    'CLAMP', 'CLANG', 'CLASH', 'CLASP', 'CLASS', 'CLEAN', 'CLEAR', 'CLERK', 'CLICK', 'CLIFF',
    'CLIMB', 'CLING', 'CLINK', 'CLOCK', 'CLONE', 'CLOSE', 'CLOTH', 'CLOUD', 'CLOUT', 'CLOVE',
    'CLOWN', 'CLUCK', 'CLUED', 'CLUMP', 'CLUNG', 'COACH', 'COAST', 'COBRA', 'COCOA', 'CODED',
    'CODER', 'COLON', 'COLOR', 'COMET', 'COMFY', 'COMIC', 'COMMA', 'CONCH', 'CONDO', 'CONIC',
    'COPSE', 'CORAL', 'CORNY', 'COUCH', 'COULD', 'COUNT', 'COUPE', 'COURT', 'COVEN', 'COVER',
    'COVET', 'COWER', 'CRACK', 'CRAFT', 'CRAMP', 'CRANE', 'CRANK', 'CRASH', 'CRASS', 'CRATE',
    'CRAVE', 'CRAWL', 'CRAZE', 'CRAZY', 'CREAK', 'CREAM', 'CREDO', 'CREED', 'CREEK', 'CREEP',
    'CREPE', 'CREPT', 'CREST', 'CRICK', 'CRIED', 'CRIER', 'CRIME', 'CRIMP', 'CRISP', 'CROAK',
    'CRONE', 'CRONY', 'CROOK', 'CROSS', 'CROWD', 'CROWN', 'CRUDE', 'CRUEL', 'CRUMB', 'CRUSH',
    'CRUST', 'CRYPT', 'CUBIC', 'CUMIN', 'CURIO', 'CURLY', 'CURRY', 'CURSE', 'CURVE', 'CURVY',
    'CUTIE', 'CYBER', 'CYCLE', 'CYNIC', 'DAISY', 'DANCE', 'DANDY', 'DATUM', 'DAUNT', 'DEALT',
    'DEATH', 'DEBIT', 'DEBUT', 'DECAY', 'DECOR', 'DECOY', 'DECRY', 'DEFER', 'DEIFY', 'DEIGN',
    'DEITY', 'DELAY', 'DELTA', 'DELVE', 'DEMON', 'DEMUR', 'DENIM', 'DENSE', 'DEPOT', 'DEPTH',
    'DERBY', 'DETER', 'DETOX', 'DEUCE', 'DEVIL', 'DIARY', 'DICEY', 'DIGIT', 'DILLY', 'DIMLY',
    'DINER', 'DINGO', 'DINGY', 'DIODE', 'DIRGE', 'DIRTY', 'DISCO', 'DITCH', 'DITTO', 'DITTY',
    'DIVER', 'DIZZY', 'DODGE', 'DODGY', 'DOGMA', 'DOING', 'DOLLY', 'DONOR', 'DONUT', 'DOPEY',
    'DOUBT', 'DOUGH', 'DOWDY', 'DOWEL', 'DOWNY', 'DOWRY', 'DOZEN', 'DRAFT', 'DRAIN', 'DRAKE',
    'DRAMA', 'DRANK', 'DRAPE', 'DRAWL', 'DRAWN', 'DREAD', 'DREAM', 'DRESS', 'DRIED', 'DRIER',
    'DRIFT', 'DRILL', 'DRINK', 'DRIVE', 'DROLL', 'DRONE', 'DROOL', 'DROOP', 'DROSS', 'DROVE',
    'DROWN', 'DRUID', 'DRUNK', 'DRYER', 'DRYLY', 'DUCHY', 'DULLY', 'DUMMY', 'DUMPY', 'DUNCE',
    'DUSKY', 'DUSTY', 'DUTCH', 'DUVET', 'DWARF', 'DWELL', 'DWELT', 'DYING', 'EAGER', 'EAGLE',
    'EARLY', 'EARTH', 'EASEL', 'EATEN', 'EATER', 'EBONY', 'ECHO', 'ECLAT', 'EDICT', 'EDIFY',
    'EERIE', 'EGRET', 'EIGHT', 'EJECT', 'EKING', 'ELATE', 'ELBOW', 'ELDER', 'ELECT', 'ELEGY',
    'ELFIN', 'ELIDE', 'ELITE', 'ELOPE', 'ELUDE', 'EMAIL', 'EMBER', 'EMCEE', 'EMPTY', 'ENACT',
    'ENDOW', 'ENEMA', 'ENEMY', 'ENJOY', 'ENNUI', 'ENSUE', 'ENTER', 'ENTRY', 'ENVOY', 'EPOCH',
    'EPOXY', 'EQUAL', 'EQUIP', 'ERASE', 'ERECT', 'ERODE', 'ERROR', 'ERUPT', 'ESSAY', 'ESTER',
    'ETHER', 'ETHIC', 'ETHOS', 'ETUDE', 'EVADE', 'EVENT', 'EVERY', 'EVICT', 'EVOKE', 'EXACT',
    'EXALT', 'EXCEL', 'EXERT', 'EXILE', 'EXIST', 'EXPEL', 'EXTOL', 'EXTRA', 'EXULT', 'EYING',
    'FABLE', 'FACET', 'FAINT', 'FAIRY', 'FAITH', 'FALSE', 'FANCY', 'FANNY', 'FARCE', 'FATAL',
    'FATTY', 'FAULT', 'FAUNA', 'FAVOR', 'FEAST', 'FECAL', 'FEIGN', 'FELLA', 'FELON', 'FEMME',
    'FEMUR', 'FENCE', 'FERAL', 'FERRY', 'FETAL', 'FETCH', 'FETID', 'FETUS', 'FEVER', 'FEWER',
    'FIBER', 'FICUS', 'FIELD', 'FIEND', 'FIERY', 'FIFTH', 'FIFTY', 'FIGHT', 'FILER', 'FILET',
    'FILLY', 'FILMY', 'FILTH', 'FINAL', 'FINCH', 'FINER', 'FIRST', 'FISHY', 'FIXER', 'FIZZY',
    'FJORD', 'FLACK', 'FLAIL', 'FLAIR', 'FLAKE', 'FLAKY', 'FLAME', 'FLANK', 'FLARE', 'FLASH',
    'FLASK', 'FLECK', 'FLEET', 'FLESH', 'FLICK', 'FLIER', 'FLING', 'FLINT', 'FLIRT', 'FLOAT',
    'FLOCK', 'FLOOD', 'FLOOR', 'FLORA', 'FLOSS', 'FLOUR', 'FLOUT', 'FLOWN', 'FLUFF', 'FLUID',
    'FLUKE', 'FLUME', 'FLUNG', 'FLUNK', 'FLUSH', 'FLUTE', 'FLYER', 'FOAMY', 'FOCAL', 'FOCUS',
    'FOGGY', 'FOIST', 'FOLIO', 'FOLLY', 'FORAY', 'FORCE', 'FORGE', 'FORGO', 'FORTE', 'FORTH',
    'FORTY', 'FORUM', 'FOUND', 'FOYER', 'FRAIL', 'FRAME', 'FRANK', 'FRAUD', 'FREAK', 'FREED',
    'FREER', 'FRESH', 'FRIAR', 'FRIED', 'FRILL', 'FRISK', 'FRITZ', 'FROCK', 'FROND', 'FRONT',
    'FROST', 'FROTH', 'FROWN', 'FROZE', 'FRUIT', 'FUDGE', 'FUGUE', 'FULLY', 'FUNGI', 'FUNKY',
    'FUNNY', 'FUROR', 'FURRY', 'FUSSY', 'FUZZY', 'GAFFE', 'GAILY', 'GAMER', 'GAMMA', 'GAMUT',
    'GASSY', 'GAUDY', 'GAUGE', 'GAUNT', 'GAUZE', 'GAWKY', 'GAYER', 'GAYLY', 'GAZER', 'GECKO',
    'GEEKY', 'GEESE', 'GENIE', 'GENRE', 'GHOST', 'GHOUL', 'GIANT', 'GIDDY', 'GIPSY', 'GIRLY',
    'GIRTH', 'GIVEN', 'GIZMO', 'GLADE', 'GLAND', 'GLARE', 'GLASS', 'GLAZE', 'GLEAM', 'GLEAN',
    'GLIDE', 'GLINT', 'GLOAT', 'GLOBE', 'GLOOM', 'GLORY', 'GLOSS', 'GLOVE', 'GLOWY', 'GLUED',
    'GLUON', 'GLUTT', 'GNASH', 'GNOME', 'GODLY', 'GOING', 'GOLEM', 'GOLLY', 'GONAD', 'GONER',
    'GOODY', 'GOOEY', 'GOOFY', 'GOOSE', 'GORGE', 'GOUDA', 'GOURD', 'GRACE', 'GRADE', 'GRAFT',
    'GRAIL', 'GRAIN', 'GRAND', 'GRANT', 'GRAPE', 'GRAPH', 'GRASP', 'GRASS', 'GRATE', 'GRAVE',
    'GRAVY', 'GRAZE', 'GREAT', 'GREED', 'GREEN', 'GREET', 'GRIEF', 'GRILL', 'GRIME', 'GRIMY',
    'GRIND', 'GRIPE', 'GROAN', 'GROIN', 'GROOM', 'GROPE', 'GROSS', 'GROUP', 'GROUT', 'GROVE',
    'GROWL', 'GROWN', 'GRUEL', 'GRUFF', 'GRUNT', 'GUARD', 'GUAVA', 'GUESS', 'GUEST', 'GUIDE',
    'GUILD', 'GUILE', 'GUILT', 'GUISE', 'GULCH', 'GULLY', 'GUMBO', 'GUMMY', 'GUPPY', 'GUSTO',
    'GUSTY', 'GYPSY', 'HABIT', 'HAIRY', 'HALVE', 'HANDY', 'HAPPY', 'HARDY', 'HAREM', 'HARPY',
    'HARRY', 'HARSH', 'HASTE', 'HASTY', 'HATCH', 'HATER', 'HAUNT', 'HAUTE', 'HAVEN', 'HAVOC',
    'HAZEL', 'HEADY', 'HEARD', 'HEART', 'HEATH', 'HEAVE', 'HEAVY', 'HEDGE', 'HEFTY', 'HEIST',
    'HELIX', 'HELLO', 'HENCE', 'HERON', 'HILLY', 'HINGE', 'HIPPO', 'HIPPY', 'HITCH', 'HOARD',
    'HOBBY', 'HOIST', 'HOLLY', 'HOMER', 'HONEY', 'HONOR', 'HORDE', 'HORNY', 'HORSE', 'HOTEL',
    'HOTLY', 'HOUND', 'HOUSE', 'HOVEL', 'HOVER', 'HOWDY', 'HUMAN', 'HUMID', 'HUMOR', 'HUMPH',
    'HUMUS', 'HUNCH', 'HUNKY', 'HURRY', 'HUSKY', 'HUSSY', 'HUTCH', 'HYDRO', 'HYENA', 'HYMEN',
    'HYPER', 'ICILY', 'ICING', 'IDEAL', 'IDIOM', 'IDIOT', 'IDLER', 'IDYLL', 'IGLOO', 'ILIAC',
    'IMAGE', 'IMBUE', 'IMPEL', 'IMPLY', 'INANE', 'INBOX', 'INCUR', 'INDEX', 'INEPT', 'INERT',
    'INFER', 'INGOT', 'INLAY', 'INLET', 'INNER', 'INPUT', 'INTER', 'INTRO', 'IONIC', 'IRATE',
    'IRONY', 'ISLET', 'ISSUE', 'ITCHY', 'IVORY', 'JACKY', 'JAUNT', 'JAZZY', 'JELLY', 'JERKY',
    'JETTY', 'JEWEL', 'JIFFY', 'JOINT', 'JOIST', 'JOKER', 'JOLLY', 'JOUST', 'JUDGE', 'JUICE',
    'JUICY', 'JUMBO', 'JUMPY', 'JUNTA', 'JUNTO', 'JUROR', 'KAPPA', 'KARMA', 'KAYAK', 'KEBAB',
    'KHAKI', 'KINKY', 'KIOSK', 'KITTY', 'KNACK', 'KNAVE', 'KNEAD', 'KNEED', 'KNEEL', 'KNELT',
    'KNIFE', 'KNOCK', 'KNOLL', 'KNOWN', 'KOALA', 'KRILL', 'LABEL', 'LABOR', 'LADEN', 'LADLE',
    'LAGER', 'LANCE', 'LANKY', 'LAPEL', 'LAPSE', 'LARGE', 'LARVA', 'LASSO', 'LATCH', 'LATER',
    'LATHE', 'LATTE', 'LAUGH', 'LAYER', 'LEACH', 'LEAFY', 'LEAKY', 'LEANT', 'LEAPT', 'LEARN',
    'LEASE', 'LEASH', 'LEAST', 'LEAVE', 'LEDGE', 'LEECH', 'LEERY', 'LEFTY', 'LEGAL', 'LEGGY',
    'LEMON', 'LEMUR', 'LEPER', 'LEVEL', 'LEVER', 'LIBEL', 'LIEGE', 'LIGHT', 'LIKEN', 'LILAC',
    'LIMBO', 'LIMIT', 'LINEN', 'LINER', 'LINGO', 'LIPID', 'LITHE', 'LIVER', 'LIVID', 'LLAMA',
    'LOAMY', 'LOATH', 'LOBBY', 'LOCAL', 'LOCUS', 'LODGE', 'LOFTY', 'LOGIC', 'LOGIN', 'LOOPY',
    'LOOSE', 'LORRY', 'LOSER', 'LOUSE', 'LOUSY', 'LOVER', 'LOWER', 'LOWLY', 'LOYAL', 'LUCID',
    'LUCKY', 'LUMEN', 'LUMPY', 'LUNAR', 'LUNCH', 'LUNGE', 'LUPUS', 'LURCH', 'LURID', 'LUSTY',
    'LYING', 'LYMPH', 'LYNCH', 'LYRIC', 'MACAW', 'MACHO', 'MACRO', 'MADAM', 'MADLY', 'MAFIA',
    'MAGIC', 'MAGMA', 'MAIZE', 'MAJOR', 'MAKER', 'MAMBO', 'MAMMA', 'MANGA', 'MANGE', 'MANGO',
    'MANGY', 'MANIA', 'MANIC', 'MANLY', 'MANOR', 'MAPLE', 'MARCH', 'MARRY', 'MARSH', 'MASON',
    'MASSE', 'MATCH', 'MATEY', 'MAUVE', 'MAXIM', 'MAYBE', 'MAYOR', 'MEALY', 'MEANT', 'MEATY',
    'MECCA', 'MEDAL', 'MEDIA', 'MEDIC', 'MELEE', 'MELON', 'MERCY', 'MERGE', 'MERIT', 'MERRY',
    'METAL', 'METER', 'METRO', 'MICRO', 'MIDGE', 'MIDST', 'MIGHT', 'MILKY', 'MIMIC', 'MINCE',
    'MINER', 'MINIM', 'MINOR', 'MINTY', 'MINUS', 'MIRTH', 'MISER', 'MISSY', 'MOCHA', 'MODAL',
    'MODEL', 'MODEM', 'MOGUL', 'MOIST', 'MOLAR', 'MOLDY', 'MONEY', 'MONTH', 'MOODY', 'MOOSE',
    'MORAL', 'MORON', 'MORPH', 'MOSSY', 'MOTEL', 'MOTIF', 'MOTOR', 'MOTTO', 'MOULT', 'MOUND',
    'MOUNT', 'MOURN', 'MOUSE', 'MOUTH', 'MOVER', 'MOVIE', 'MOWER', 'MUCKY', 'MUCUS', 'MUDDY',
    'MULCH', 'MUMMY', 'MUNCH', 'MURAL', 'MURKY', 'MUSHY', 'MUSIC', 'MUSKY', 'MUSTY', 'MYRRH',
    'NADIR', 'NAIVE', 'NANNY', 'NASAL', 'NASTY', 'NATAL', 'NAVAL', 'NAVEL', 'NEEDY', 'NEIGH',
    'NERDY', 'NERVE', 'NEVER', 'NEWER', 'NEWLY', 'NEXUS', 'NICHE', 'NIECE', 'NIGHT', 'NINJA',
    'NINNY', 'NINTH', 'NOBLE', 'NOBLY', 'NOISE', 'NOISY', 'NOMAD', 'NOOSE', 'NORTH', 'NOSEY',
    'NOTCH', 'NOVEL', 'NUDGE', 'NURSE', 'NUTTY', 'NYLON', 'NYMPH', 'OAKEN', 'OBESE', 'OCCUR',
    'OCEAN', 'OCTAL', 'OCTET', 'ODDER', 'ODDLY', 'OFFAL', 'OFFER', 'OFTEN', 'OLDEN', 'OLDER',
    'OLIVE', 'OMBRE', 'OMEGA', 'ONION', 'ONSET', 'OPERA', 'OPINE', 'OPIUM', 'OPTIC', 'ORBIT',
    'ORDER', 'ORGAN', 'OTHER', 'OTTER', 'OUGHT', 'OUNCE', 'OUTDO', 'OUTER', 'OUTGO', 'OVARY',
    'OVATE', 'OVERT', 'OVINE', 'OVOID', 'OWING', 'OWNER', 'OXIDE', 'OZONE', 'PADDY', 'PAGAN',
    'PAINT', 'PALER', 'PALSY', 'PANEL', 'PANIC', 'PANSY', 'PAPAL', 'PAPER', 'PARER', 'PARKA',
    'PARRY', 'PARSE', 'PARTY', 'PASTA', 'PASTE', 'PASTY', 'PATCH', 'PATIO', 'PATSY', 'PATTY',
    'PAUSE', 'PAYEE', 'PAYER', 'PEACE', 'PEACH', 'PEARL', 'PECAN', 'PEDAL', 'PENAL', 'PENCE',
    'PENNE', 'PENNY', 'PERCH', 'PERIL', 'PERKY', 'PESKY', 'PESTO', 'PETAL', 'PETTY', 'PHASE',
    'PHONE', 'PHONY', 'PHOTO', 'PIANO', 'PICKY', 'PIECE', 'PIETY', 'PIGGY', 'PILOT', 'PINCH',
    'PINEY', 'PINKY', 'PINTO', 'PIPER', 'PIQUE', 'PITCH', 'PITHY', 'PIVOT', 'PIXEL', 'PIXIE',
    'PIZZA', 'PLACE', 'PLAID', 'PLAIN', 'PLAIT', 'PLANE', 'PLANK', 'PLANT', 'PLATE', 'PLAZA',
    'PLEAD', 'PLEAT', 'PLIED', 'PLIER', 'PLUCK', 'PLUMB', 'PLUME', 'PLUMP', 'PLUNK', 'PLUSH',
    'POESY', 'POINT', 'POISE', 'POKER', 'POLAR', 'POLKA', 'POLYP', 'POOCH', 'POPPY', 'PORCH',
    'POSER', 'POSIT', 'POSSE', 'POUCH', 'POUND', 'POUTY', 'POWER', 'PRANK', 'PRAWN', 'PREEN',
    'PRESS', 'PRICE', 'PRICK', 'PRIDE', 'PRIED', 'PRIME', 'PRIMO', 'PRINT', 'PRIOR', 'PRISM',
    'PRIVY', 'PRIZE', 'PROBE', 'PRONE', 'PRONG', 'PROOF', 'PROSE', 'PROUD', 'PROVE', 'PROWL',
    'PROXY', 'PRUDE', 'PRUNE', 'PSALM', 'PUBIC', 'PUDGY', 'PUFFY', 'PULPY', 'PULSE', 'PUNCH',
    'PUPIL', 'PUPPY', 'PUREE', 'PURER', 'PURGE', 'PURSE', 'PUSHY', 'PUTTY', 'PYGMY', 'QUACK',
    'QUAFF', 'QUAIL', 'QUAKE', 'QUALM', 'QUARK', 'QUART', 'QUASH', 'QUASI', 'QUEEN', 'QUEER',
    'QUELL', 'QUERY', 'QUEST', 'QUEUE', 'QUICK', 'QUIET', 'QUILL', 'QUILT', 'QUIRK', 'QUITE',
    'QUOTA', 'QUOTE', 'QUOTH', 'RABBI', 'RABID', 'RACER', 'RADAR', 'RADII', 'RADIO', 'RAINY',
    'RAISE', 'RAJAH', 'RALLY', 'RALPH', 'RAMEN', 'RANCH', 'RANDY', 'RANGE', 'RAPID', 'RARER',
    'RASPY', 'RATIO', 'RATTY', 'RAVEN', 'RAYON', 'RAZOR', 'REACH', 'REACT', 'READY', 'REALM',
    'REARM', 'REBEL', 'REBUS', 'REBUT', 'RECAP', 'RECUR', 'RECUT', 'REEDY', 'REFER', 'REFIT',
    'REGAL', 'REHAB', 'REIGN', 'RELAX', 'RELAY', 'RELIC', 'REMIT', 'RENAL', 'RENEW', 'REPAY',
    'REPEL', 'REPLY', 'RESET', 'RESIN', 'RETCH', 'RETRO', 'RETRY', 'REUSE', 'REVEL', 'REVUE',
    'RHINO', 'RHYME', 'RIDER', 'RIDGE', 'RIFLE', 'RIGHT', 'RIGID', 'RIGOR', 'RINSE', 'RIPEN',
    'RIPER', 'RISEN', 'RISER', 'RISKY', 'RIVAL', 'RIVER', 'RIVET', 'ROACH', 'ROAST', 'ROBIN',
    'ROBOT', 'ROCKY', 'RODEO', 'ROGER', 'ROGUE', 'ROOMY', 'ROOST', 'ROTOR', 'ROUGE', 'ROUGH',
    'ROUND', 'ROUSE', 'ROUTE', 'ROVER', 'ROWED', 'ROWER', 'ROYAL', 'RUDDY', 'RUDER', 'RUGBY',
    'RULER', 'RUMBA', 'RUMOR', 'RUPEE', 'RURAL', 'RUSTY', 'SADLY', 'SAFER', 'SAINT', 'SALAD',
    'SALLY', 'SALON', 'SALSA', 'SALTY', 'SALVE', 'SALVO', 'SANDY', 'SANER', 'SAPPY', 'SASSY',
    'SATIN', 'SATYR', 'SAUCE', 'SAUCY', 'SAUNA', 'SAUTE', 'SAVOR', 'SAVOY', 'SAVVY', 'SCALD',
    'SCALE', 'SCALP', 'SCALY', 'SCAMP', 'SCANT', 'SCARE', 'SCARF', 'SCARY', 'SCENE', 'SCENT',
    'SCION', 'SCOFF', 'SCOLD', 'SCOPE', 'SCORE', 'SCORN', 'SCOUR', 'SCOUT', 'SCOWL', 'SCRAM',
    'SCRAP', 'SCREE', 'SCREW', 'SCRUB', 'SCRUM', 'SCUBA', 'SCUFF', 'SCULP', 'SCURF', 'SEEDY',
    'SEGUE', 'SEIZE', 'SEMEN', 'SENSE', 'SEPIA', 'SERIF', 'SERUM', 'SERVE', 'SETUP', 'SEVEN',
    'SEVER', 'SEWER', 'SHACK', 'SHADE', 'SHADY', 'SHAFT', 'SHAKE', 'SHAKY', 'SHALE', 'SHALL',
    'SHALT', 'SHAME', 'SHANK', 'SHAPE', 'SHARD', 'SHARE', 'SHARK', 'SHARP', 'SHAVE', 'SHAWL',
    'SHEAR', 'SHEEN', 'SHEEP', 'SHEER', 'SHEET', 'SHEIK', 'SHELF', 'SHELL', 'SHIED', 'SHIFT',
    'SHINE', 'SHINY', 'SHIRE', 'SHIRK', 'SHIRT', 'SHOAL', 'SHOCK', 'SHONE', 'SHOOK', 'SHOOT',
    'SHORE', 'SHORN', 'SHORT', 'SHOUT', 'SHOVE', 'SHOWN', 'SHOWY', 'SHREW', 'SHRUB', 'SHRUG',
    'SHUCK', 'SHUNT', 'SHUSH', 'SHYLY', 'SIEGE', 'SIEVE', 'SIGHT', 'SIGMA', 'SILKY', 'SILLY',
    'SINCE', 'SINEW', 'SINGE', 'SIREN', 'SISSY', 'SIXTH', 'SIXTY', 'SKATE', 'SKIER', 'SKIFF',
    'SKILL', 'SKIMP', 'SKIRT', 'SKULK', 'SKULL', 'SKUNK', 'SLACK', 'SLAIN', 'SLANG', 'SLANT',
    'SLASH', 'SLATE', 'SLAVE', 'SLEEK', 'SLEEP', 'SLEET', 'SLEPT', 'SLICE', 'SLICK', 'SLIDE',
    'SLIME', 'SLIMY', 'SLING', 'SLINK', 'SLOOP', 'SLOPE', 'SLOSH', 'SLOTH', 'SLUMP', 'SLUNG',
    'SLUNK', 'SLURP', 'SLUSH', 'SLYLY', 'SMACK', 'SMALL', 'SMART', 'SMASH', 'SMEAR', 'SMELL',
    'SMELT', 'SMILE', 'SMIRK', 'SMITE', 'SMITH', 'SMOCK', 'SMOKE', 'SMOKY', 'SMOTE', 'SNACK',
    'SNAIL', 'SNAKE', 'SNAKY', 'SNARE', 'SNARL', 'SNEAK', 'SNEER', 'SNIDE', 'SNIFF', 'SNIPE',
    'SNOOP', 'SNORE', 'SNORT', 'SNOUT', 'SNOWY', 'SNUCK', 'SNUFF', 'SOAPY', 'SOBER', 'SOGGY',
    'SOLAR', 'SOLID', 'SOLVE', 'SONAR', 'SONIC', 'SOOTH', 'SOOTY', 'SORRY', 'SOUND', 'SOUTH',
    'SOWER', 'SPACE', 'SPADE', 'SPANK', 'SPARE', 'SPARK', 'SPASM', 'SPAWN', 'SPEAK', 'SPEAR',
    'SPECK', 'SPEED', 'SPELL', 'SPELT', 'SPEND', 'SPENT', 'SPERM', 'SPICE', 'SPICY', 'SPIED',
    'SPIEL', 'SPIKE', 'SPIKY', 'SPILL', 'SPILT', 'SPINE', 'SPINY', 'SPIRE', 'SPITE', 'SPLAT',
    'SPLIT', 'SPOIL', 'SPOKE', 'SPOOF', 'SPOOK', 'SPOOL', 'SPOON', 'SPORE', 'SPORT', 'SPOUT',
    'SPRAY', 'SPREE', 'SPRIG', 'SPUNK', 'SPURN', 'SPURT', 'SQUAD', 'SQUAT', 'SQUIB', 'STACK',
    'STAFF', 'STAGE', 'STAID', 'STAIN', 'STAIR', 'STAKE', 'STALE', 'STALK', 'STALL', 'STAMP',
    'STAND', 'STANK', 'STARE', 'STARK', 'START', 'STASH', 'STATE', 'STAVE', 'STEAD', 'STEAK',
    'STEAL', 'STEAM', 'STEED', 'STEEL', 'STEEP', 'STEER', 'STEIN', 'STEMS', 'STENCH', 'STERN',
    'STICK', 'STIFF', 'STILL', 'STILT', 'STING', 'STINK', 'STINT', 'STOCK', 'STOIC', 'STOKE',
    'STOLE', 'STOMP', 'STONE', 'STONY', 'STOOD', 'STOOL', 'STOOP', 'STORE', 'STORK', 'STORM',
    'STORY', 'STOUT', 'STOVE', 'STRAP', 'STRAW', 'STRAY', 'STRIP', 'STRUT', 'STUCK', 'STUDY',
    'STUFF', 'STUMP', 'STUNG', 'STUNK', 'STUNT', 'STYLE', 'SUAVE', 'SUGAR', 'SUING', 'SUITE',
    'SULKY', 'SULLY', 'SUMAC', 'SUNNY', 'SUPER', 'SURER', 'SURGE', 'SURLY', 'SUSHI', 'SWAMI',
    'SWAMP', 'SWARM', 'SWASH', 'SWATH', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL', 'SWEPT',
    'SWIFT', 'SWILL', 'SWINE', 'SWING', 'SWIRL', 'SWISH', 'SWOON', 'SWOOP', 'SWORD', 'SWORE',
    'SWORN', 'SWUNG', 'SYNOD', 'SYRUP', 'TABBY', 'TABLE', 'TABOO', 'TACIT', 'TACKY', 'TAFFY',
    'TAINT', 'TAKEN', 'TAKER', 'TALON', 'TANGY', 'TAPER', 'TAPIR', 'TARDY', 'TAROT', 'TASTE',
    'TASTY', 'TATTY', 'TAUNT', 'TAWNY', 'TEACH', 'TEARY', 'TEASE', 'TEDDY', 'TEETH', 'TEMPO',
    'TENET', 'TENOR', 'TENSE', 'TENTH', 'TEPEE', 'TEPID', 'TERRA', 'TERSE', 'TESTY', 'THANK',
    'THEFT', 'THEIR', 'THEME', 'THERE', 'THESE', 'THETA', 'THICK', 'THIEF', 'THIGH', 'THING',
    'THINK', 'THIRD', 'THONG', 'THORN', 'THOSE', 'THREE', 'THREW', 'THROB', 'THROE', 'THROW',
    'THRUM', 'THUMB', 'THUMP', 'THYME', 'TIARA', 'TIBIA', 'TIDAL', 'TIGER', 'TIGHT', 'TILDE',
    'TIMER', 'TIMID', 'TIPSY', 'TITAN', 'TITHE', 'TITLE', 'TOAST', 'TODAY', 'TODDY', 'TOKEN',
    'TONAL', 'TONGA', 'TONIC', 'TOOTH', 'TOPAZ', 'TOPIC', 'TORCH', 'TORSO', 'TORUS', 'TOTAL',
    'TOTEM', 'TOUCH', 'TOUGH', 'TOWEL', 'TOWER', 'TOXIC', 'TOXIN', 'TRACE', 'TRACK', 'TRACT',
    'TRADE', 'TRAIL', 'TRAIN', 'TRAIT', 'TRAMP', 'TRASH', 'TRAWL', 'TREAD', 'TREAT', 'TREND',
    'TRIAD', 'TRICE', 'TRICK', 'TRIED', 'TRIPE', 'TRITE', 'TROLL', 'TROOP', 'TROPE', 'TROUT',
    'TROVE', 'TRUCE', 'TRUCK', 'TRUER', 'TRULY', 'TRUMP', 'TRUNK', 'TRUSS', 'TRUST', 'TRUTH',
    'TRYST', 'TUBAL', 'TUBER', 'TULIP', 'TULLE', 'TUMOR', 'TUNIC', 'TURBO', 'TUTOR', 'TWANG',
    'TWEAK', 'TWEED', 'TWEET', 'TWICE', 'TWINE', 'TWIRL', 'TWIST', 'TWIXT', 'TYING', 'UDDER',
    'ULCER', 'ULTRA', 'UMBRA', 'UNCLE', 'UNCUT', 'UNDER', 'UNDID', 'UNDUE', 'UNFED', 'UNFIT',
    'UNIFY', 'UNION', 'UNITE', 'UNITY', 'UNLIT', 'UNMET', 'UNSET', 'UNTIE', 'UNTIL', 'UNWED',
    'UNZIP', 'UPPER', 'UPSET', 'URBAN', 'URINE', 'USAGE', 'USHER', 'USING', 'USUAL', 'USURP',
    'UTILE', 'UTTER', 'VAGUE', 'VALET', 'VALID', 'VALOR', 'VALUE', 'VALVE', 'VAPID', 'VAPOR',
    'VAULT', 'VAUNT', 'VEGAN', 'VENOM', 'VENUE', 'VERGE', 'VERSE', 'VERSO', 'VERVE', 'VICAR',
    'VIDEO', 'VIGIL', 'VIGOR', 'VILLA', 'VINYL', 'VIOLA', 'VIPER', 'VIRAL', 'VIRUS', 'VISIT',
    'VISOR', 'VISTA', 'VITAL', 'VIVID', 'VIXEN', 'VOCAL', 'VODKA', 'VOGUE', 'VOICE', 'VOILA',
    'VOTER', 'VOUCH', 'VOWEL', 'VYING', 'WACKY', 'WAFER', 'WAGER', 'WAGON', 'WAIST', 'WAIVE',
    'WALTZ', 'WARTY', 'WASTE', 'WATCH', 'WATER', 'WAVER', 'WAXEN', 'WEARY', 'WEAVE', 'WEDGE',
    'WEEDY', 'WEIGH', 'WEIRD', 'WELCH', 'WELSH', 'WENCH', 'WHACK', 'WHALE', 'WHARF', 'WHEAT',
    'WHEEL', 'WHELP', 'WHERE', 'WHICH', 'WHIFF', 'WHILE', 'WHINE', 'WHINY', 'WHIRL', 'WHISK',
    'WHITE', 'WHOLE', 'WHOOP', 'WHOSE', 'WIDEN', 'WIDER', 'WIDOW', 'WIDTH', 'WIELD', 'WIGHT',
    'WILLY', 'WIMPY', 'WINCE', 'WINCH', 'WINDY', 'WISER', 'WISPY', 'WITCH', 'WITTY', 'WOKEN',
    'WOMAN', 'WOMEN', 'WOODY', 'WOOER', 'WOOLY', 'WOOZY', 'WORDY', 'WORLD', 'WORRY', 'WORSE',
    'WORST', 'WORTH', 'WOULD', 'WOUND', 'WOVEN', 'WRACK', 'WRATH', 'WREAK', 'WRECK', 'WREST',
    'WRING', 'WRIST', 'WRITE', 'WRONG', 'WROTE', 'WRUNG', 'WRYLY', 'YACHT', 'YEARN', 'YEAST',
    'YIELD', 'YOUNG', 'YOUTH', 'ZEBRA', 'ZESTY', 'ZONAL'
];

// Game state
const gameState = {
    targetWord: '',
    currentRow: 0,
    currentTile: 0,
    guesses: Array(6).fill().map(() => Array(5).fill('')),
    gameOver: false,
    gameWon: false,
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    usedWords: [],
    keyboardState: {}
};

// DOM elements
const homepage = document.getElementById('homepage');
const gameContainer = document.getElementById('gameContainer');
const gameBoard = document.getElementById('gameBoard');
const messageElement = document.getElementById('message');
const gamesPlayedElement = document.getElementById('gamesPlayed');
const winPercentageElement = document.getElementById('winPercentage');
const currentStreakElement = document.getElementById('currentStreak');
const currentGuessElement = document.getElementById('currentGuess');
const wordListElement = document.getElementById('wordList');
const victoryCelebration = document.getElementById('victoryCelebration');
const winAnimation = document.getElementById('winAnimation');
const hintBtn = document.getElementById('hintBtn');
const resetBtn = document.getElementById('resetBtn');
const backBtn = document.getElementById('backBtn');
const startBtn = document.getElementById('startBtn');

// Start game button
startBtn.addEventListener('click', () => {
    homepage.style.display = 'none';
    gameContainer.style.display = 'flex';
    initGame();
});

// Back to menu button
backBtn.addEventListener('click', () => {
    gameContainer.style.display = 'none';
    homepage.style.display = 'flex';
    hideWinAnimation();
});

// Reset game button - COMPLETELY RESETS ALL STATS
resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset ALL game statistics? This will clear your leaderboard, streaks, and all progress.')) {
        resetAllStats();
        resetGame();
        showMessage('All statistics have been reset! Fresh start!', 'info');
    }
});

// Initialize the game
function initGame() {
    // Load stats from localStorage
    loadStats();
    
    // Select a random word
    selectRandomWord();
    
    // Initialize game board
    initializeBoard();
    
    // Initialize keyboard
    initializeKeyboard();
    
    // Reset keyboard state
    gameState.keyboardState = {};
    
    // Update stats display
    updateStats();
    
    // Reset game state
    gameState.currentRow = 0;
    gameState.currentTile = 0;
    gameState.gameOver = false;
    gameState.gameWon = false;
    gameState.guesses = Array(6).fill().map(() => Array(5).fill(''));
    
    // Update UI
    updateCurrentGuess();
    updateWordList();
    
    // Add event listeners
    document.addEventListener('keydown', handleKeyPress);
    
    // Hide win animation if it's showing
    hideWinAnimation();
    
    // Show welcome message
    showMessage('Start climbing! Guess the 5-letter word to reach the top!', 'info');
}

// Reset the current game (without clearing stats)
function resetGame() {
    // Reset game state
    gameState.currentRow = 0;
    gameState.currentTile = 0;
    gameState.gameOver = false;
    gameState.gameWon = false;
    gameState.guesses = Array(6).fill().map(() => Array(5).fill(''));
    gameState.keyboardState = {};
    
    // Select new word
    selectRandomWord();
    
    // Reset board
    initializeBoard();
    
    // Reset keyboard colors
    document.querySelectorAll('.key').forEach(key => {
        key.classList.remove('correct', 'present', 'absent');
    });
    
    // Clear previous climbs from the display
    clearPreviousClimbs();
    
    // Update UI
    updateCurrentGuess();
    
    // Hide win animation
    hideWinAnimation();
    
    // Show message
    showMessage('New ladder climb started!', 'info');
}

// COMPLETELY RESET ALL STATISTICS
function resetAllStats() {
    // Reset game state statistics
    gameState.gamesPlayed = 0;
    gameState.gamesWon = 0;
    gameState.currentStreak = 0;
    gameState.maxStreak = 0;
    gameState.usedWords = [];
    
    // Clear localStorage
    localStorage.removeItem('letterLadderStats');
    
    // Update display
    updateStats();
    updateWordList();
    
    console.log('All statistics have been reset');
}

// Clear previous climbs display
function clearPreviousClimbs() {
    // Clear the word list display
    wordListElement.innerHTML = '';
}

// Load stats from localStorage
function loadStats() {
    const savedStats = localStorage.getItem('letterLadderStats');
    if (savedStats) {
        const stats = JSON.parse(savedStats);
        gameState.gamesPlayed = stats.gamesPlayed || 0;
        gameState.gamesWon = stats.gamesWon || 0;
        gameState.currentStreak = stats.currentStreak || 0;
        gameState.maxStreak = stats.maxStreak || 0;
        gameState.usedWords = stats.usedWords || [];
    }
}

// Save stats to localStorage
function saveStats() {
    const stats = {
        gamesPlayed: gameState.gamesPlayed,
        gamesWon: gameState.gamesWon,
        currentStreak: gameState.currentStreak,
        maxStreak: gameState.maxStreak,
        usedWords: gameState.usedWords
    };
    localStorage.setItem('letterLadderStats', JSON.stringify(stats));
}

// Select a random word (not used recently)
function selectRandomWord() {
    // Filter out recently used words
    const availableWords = WORD_LIST.filter(word => 
        !gameState.usedWords.includes(word)
    );
    
    // If we've used all words, reset the used words list
    const wordPool = availableWords.length > 0 ? availableWords : WORD_LIST;
    
    // Select random word
    const randomIndex = Math.floor(Math.random() * wordPool.length);
    gameState.targetWord = wordPool[randomIndex];
    
    console.log('Target word:', gameState.targetWord); // For debugging only
}

// Initialize the game board
function initializeBoard() {
    gameBoard.innerHTML = '';
    
    for (let row = 0; row < 6; row++) {
        const rowElement = document.createElement('div');
        rowElement.className = 'guess-row';
        rowElement.id = `row-${row}`;
        
        for (let tile = 0; tile < 5; tile++) {
            const tileElement = document.createElement('div');
            tileElement.className = 'letter-tile';
            tileElement.id = `tile-${row}-${tile}`;
            rowElement.appendChild(tileElement);
        }
        
        gameBoard.appendChild(rowElement);
    }
}

// Initialize keyboard event listeners
function initializeKeyboard() {
    document.querySelectorAll('.key').forEach(key => {
        key.addEventListener('click', () => {
            const keyValue = key.getAttribute('data-key');
            if (keyValue === 'enter') {
                submitGuess();
            } else if (keyValue === 'backspace') {
                deleteLetter();
            } else {
                addLetter(keyValue);
            }
        });
    });
}

// Handle keyboard input
function handleKeyPress(event) {
    if (gameState.gameOver) return;
    
    const key = event.key.toLowerCase();
    
    if (key === 'enter') {
        submitGuess();
    } else if (key === 'backspace' || key === 'delete') {
        deleteLetter();
    } else if (/^[a-z]$/.test(key)) {
        addLetter(key);
    }
}

// Add a letter to the current guess
function addLetter(letter) {
    if (gameState.gameOver || gameState.currentTile >= 5) return;
    
    const tile = document.getElementById(`tile-${gameState.currentRow}-${gameState.currentTile}`);
    tile.textContent = letter.toUpperCase();
    tile.classList.add('filled');
    tile.classList.add('ladder-climb');
    
    // Reset animation for next use
    setTimeout(() => {
        tile.classList.remove('ladder-climb');
    }, 500);
    
    gameState.guesses[gameState.currentRow][gameState.currentTile] = letter.toUpperCase();
    gameState.currentTile++;
}

// Delete the last letter
function deleteLetter() {
    if (gameState.gameOver || gameState.currentTile <= 0) return;
    
    gameState.currentTile--;
    const tile = document.getElementById(`tile-${gameState.currentRow}-${gameState.currentTile}`);
    tile.textContent = '';
    tile.classList.remove('filled');
    
    gameState.guesses[gameState.currentRow][gameState.currentTile] = '';
}

// Submit a guess
function submitGuess() {
    if (gameState.gameOver) return;
    
    if (gameState.currentTile < 5) {
        showMessage('Need 5 letters to climb!', 'error');
        shakeRow();
        return;
    }
    
    const guess = gameState.guesses[gameState.currentRow].join('');
    
    // Check if word is valid
    if (!isValidWord(guess)) {
        showMessage('Word not in dictionary!', 'error');
        shakeRow();
        return;
    }
    
    // Process the guess
    processGuess(guess);
}

// Check if word is valid
function isValidWord(word) {
    return WORD_LIST.includes(word);
}

// Process a valid guess
function processGuess(guess) {
    const targetWord = gameState.targetWord;
    const result = Array(5).fill('absent');
    const targetLetters = targetWord.split('');
    const guessLetters = guess.split('');
    
    // First pass: mark correct letters (green)
    for (let i = 0; i < 5; i++) {
        if (guessLetters[i] === targetLetters[i]) {
            result[i] = 'correct';
            targetLetters[i] = null; // Mark as used
            guessLetters[i] = null;
        }
    }
    
    // Second pass: mark present letters (yellow)
    for (let i = 0; i < 5; i++) {
        if (guessLetters[i] === null) continue;
        
        const index = targetLetters.indexOf(guessLetters[i]);
        if (index !== -1) {
            result[i] = 'present';
            targetLetters[index] = null; // Mark as used
        }
    }
    
    // Update tiles with animation delay
    for (let i = 0; i < 5; i++) {
        const tile = document.getElementById(`tile-${gameState.currentRow}-${i}`);
        const key = document.querySelector(`.key[data-key="${guess[i].toLowerCase()}"]`);
        
        // Update tile
        setTimeout(() => {
            tile.classList.add('flip');
            tile.classList.add(result[i]);
            
            // Update keyboard key - only upgrade, don't downgrade
            const currentKeyState = gameState.keyboardState[guess[i]] || '';
            if (result[i] === 'correct') {
                key.classList.add('correct');
                key.classList.remove('present', 'absent');
                gameState.keyboardState[guess[i]] = 'correct';
            } else if (result[i] === 'present' && currentKeyState !== 'correct') {
                key.classList.add('present');
                key.classList.remove('absent');
                gameState.keyboardState[guess[i]] = 'present';
            } else if (result[i] === 'absent' && !currentKeyState) {
                key.classList.add('absent');
                gameState.keyboardState[guess[i]] = 'absent';
            }
        }, i * 300);
    }
    
    // Check for win
    if (guess === targetWord) {
        setTimeout(() => {
            gameWon();
        }, 1800);
    } else if (gameState.currentRow === 5) {
        // Last guess, game lost
        setTimeout(() => {
            gameLost();
        }, 1800);
    } else {
        // Move to next row after animations
        setTimeout(() => {
            gameState.currentRow++;
            gameState.currentTile = 0;
            updateCurrentGuess();
            showMessage('Climb to the next step!', 'info');
        }, 1800);
    }
}

// Handle game win
function gameWon() {
    gameState.gameOver = true;
    gameState.gameWon = true;
    gameState.gamesPlayed++;
    gameState.gamesWon++;
    gameState.currentStreak++;
    gameState.maxStreak = Math.max(gameState.maxStreak, gameState.currentStreak);
    
    // Add word to used words
    if (!gameState.usedWords.includes(gameState.targetWord)) {
        gameState.usedWords.push(gameState.targetWord);
    }
    
    // Save stats
    saveStats();
    updateStats();
    
    // Show victory message
    const guessCount = gameState.currentRow + 1;
    const climbWord = guessCount === 1 ? 'record climb' : `${guessCount} steps`;
    showMessage(`🏆 You reached the top in ${climbWord}!`, 'success');
    
    // Show enhanced win animation
    showEnhancedWinAnimation();
    
    // Celebrate with improved effects
    createEnhancedConfetti();
    
    // Update word list
    updateWordList();
}

// Handle game loss
function gameLost() {
    gameState.gameOver = true;
    gameState.gamesPlayed++;
    gameState.currentStreak = 0;
    
    // Add word to used words
    if (!gameState.usedWords.includes(gameState.targetWord)) {
        gameState.usedWords.push(gameState.targetWord);
    }
    
    // Save stats
    saveStats();
    updateStats();
    
    // Show loss message
    showMessage(`😔 The word was ${gameState.targetWord}. Try a new climb!`, 'error');
    
    // Update word list
    updateWordList();
}

// Show enhanced win animation
function showEnhancedWinAnimation() {
    const winAnimation = document.getElementById('winAnimation');
    const winText = winAnimation.querySelector('.win-text');
    
    // Update win text
    winText.innerHTML = `
        <div class="peak-text">YOU CLIMBED<br>TO THE PEAK!</div>
        <div class="peak-icon">⛰️</div>
        <div style="font-size: 3.5rem; margin-top: 20px; animation: peakGlow 2s infinite;">
            🎉 YOU WIN! 🎉
        </div>
        <div class="victory-ladder"></div>
    `;
    
    winAnimation.classList.add('show');
    
    // Create climbing ladder effect
    createClimbingEffect();
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        hideWinAnimation();
    }, 4000);
}

// Create climbing ladder effect
function createClimbingEffect() {
    const tiles = document.querySelectorAll('.letter-tile');
    
    // Animate tiles from bottom to top like climbing
    tiles.forEach((tile, index) => {
        const row = Math.floor(index / 5);
        const delay = (5 - row) * 100; // Bottom rows animate first
        
        setTimeout(() => {
            tile.classList.add('victory-tile');
            
            // Add sparkle effect
            if (tile.classList.contains('correct')) {
                createSparkle(tile);
            }
        }, delay);
    });
}

// Create sparkle effect on correct tiles
function createSparkle(tile) {
    const rect = tile.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: gold;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                animation: sparklePop 0.6s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 600);
        }, i * 100);
    }
}

// Enhanced confetti with climbing theme
function createEnhancedConfetti() {
    victoryCelebration.style.display = 'block';
    
    // Create ladder-shaped confetti
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random position at bottom (starting climb)
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '95%'; // Start from bottom
            
            // Climbing-themed colors
            const colors = ['#00e5ff', '#2979ff', '#7c4dff', '#00c853', '#ffd700', '#ffffff'];
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Random size and shape
            const size = Math.random() * 15 + 5;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            // Make some confetti look like ladder rungs
            if (Math.random() > 0.7) {
                confetti.style.width = `${size * 3}px`;
                confetti.style.height = '4px';
                confetti.style.borderRadius = '2px';
            }
            
            // Climbing animation - float upward
            confetti.style.animation = `floatUp ${Math.random() * 2 + 1.5}s ease-out forwards`;
            
            victoryCelebration.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.remove();
                }
            }, 2000);
        }, i * 20); // Stagger creation
    }
    
    // Add some special "PEAK" letters
    setTimeout(() => {
        const letters = ['P', 'E', 'A', 'K', '🎯', '🏁'];
        letters.forEach((letter, index) => {
            setTimeout(() => {
                const letterConfetti = document.createElement('div');
                letterConfetti.style.cssText = `
                    position: fixed;
                    font-size: 2rem;
                    font-weight: bold;
                    color: gold;
                    text-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
                    left: ${20 + index * 15}%;
                    top: 40%;
                    animation: floatUp 3s ease-out ${index * 0.3}s forwards;
                    z-index: 1001;
                    pointer-events: none;
                `;
                letterConfetti.textContent = letter;
                victoryCelebration.appendChild(letterConfetti);
                
                setTimeout(() => letterConfetti.remove(), 2500);
            }, index * 200);
        });
    }, 500);
    
    // Hide container after animation
    setTimeout(() => {
        victoryCelebration.style.display = 'none';
        victoryCelebration.innerHTML = '';
    }, 3000);
}

// Hide win animation
function hideWinAnimation() {
    const winAnimation = document.getElementById('winAnimation');
    winAnimation.classList.remove('show');
}

// Shake the current row (for invalid input)
function shakeRow() {
    const row = document.getElementById(`row-${gameState.currentRow}`);
    row.classList.add('shake');
    
    setTimeout(() => {
        row.classList.remove('shake');
    }, 500);
}

// Show a message
function showMessage(text, type) {
    messageElement.textContent = text;
    messageElement.className = `message ${type} show`;
    
    setTimeout(() => {
        messageElement.classList.remove('show');
    }, 3000);
}

// Update stats display
function updateStats() {
    gamesPlayedElement.textContent = gameState.gamesPlayed;
    
    const winPercentage = gameState.gamesPlayed > 0 
        ? Math.round((gameState.gamesWon / gameState.gamesPlayed) * 100) 
        : 0;
    winPercentageElement.textContent = `${winPercentage}%`;
    
    currentStreakElement.textContent = gameState.currentStreak;
    currentGuessElement.textContent = gameState.currentRow + 1;
}

// Update current guess display
function updateCurrentGuess() {
    currentGuessElement.textContent = gameState.currentRow + 1;
}

// Update word list display
function updateWordList() {
    wordListElement.innerHTML = '';
    
    // Show last 10 used words
    const recentWords = gameState.usedWords.slice(-10);
    
    recentWords.forEach(word => {
        const wordElement = document.createElement('div');
        wordElement.className = 'word-item';
        wordElement.textContent = word;
        
        if (word === gameState.targetWord && gameState.gameOver) {
            wordElement.classList.add('used');
        }
        
        wordListElement.appendChild(wordElement);
    });
}

// Provide a hint
hintBtn.addEventListener('click', () => {
    if (gameState.gameOver || gameState.currentTile >= 5) return;
    
    // Find a correct letter that hasn't been guessed yet in current row
    const targetLetters = gameState.targetWord.split('');
    const currentRowLetters = gameState.guesses[gameState.currentRow];
    
    // Find first position that's empty and where we know the letter
    for (let i = 0; i < 5; i++) {
        if (currentRowLetters[i] === '' && gameState.currentTile < 5) {
            // Add this letter to the current guess
            addLetter(targetLetters[i].toLowerCase());
            showMessage('Ladder step revealed!', 'info');
            return;
        }
    }
    
    showMessage('Already at the top step!', 'info');
});

// Initialize the game when page loads
window.addEventListener('DOMContentLoaded', () => {
    // Show homepage by default
    homepage.style.display = 'flex';
    gameContainer.style.display = 'none';
    
    // Load stats for display on homepage if needed
    loadStats();
});