// The gallery as first published. Once photos are saved on /gallery/manage, that list is used instead.
const photo = (id, width, height, en = '', ta = '', si = '') => ({
  id,
  src: `/images/gallery/${id}.jpg`,
  width,
  height,
  caption: { en, ta, si },
});

const DEFAULT_PHOTOS = [
  photo('temple-tower', 900, 1600, 'Thiruketheeswaram Temple, Mannar', 'திருக்கேதீஸ்வரம் ஆலயம், மன்னார்', 'තිරුකේතීස්වරම් කෝවිල, මන්නාරම'),
  photo('van-lakeside', 1600, 900, 'Our Toyota KDH van', 'எங்கள் டொயோட்டா KDH வேன்', 'අපේ ටොයෝටා KDH වෑන් රථය'),
  photo('university-of-jaffna', 1449, 905, 'University of Jaffna', 'யாழ்ப்பாணப் பல்கலைக்கழகம்', 'යාපනය විශ්වවිද්‍යාලය'),
  photo('van-white-sand', 1600, 900),
  photo('mannar-trip', 988, 1280, 'Madhu Church, Thiruketheeswaram Temple and Mannar Beach', 'மடு அன்னை திருத்தலம், திருக்கேதீஸ்வரம் ஆலயம், மன்னார் கடற்கரை', 'මඩු දේවස්ථානය, තිරුකේතීස්වරම් කෝවිල සහ මන්නාරම් වෙරළ'),
  photo('van-under-trees', 1600, 900),
  photo('white-sand-temple', 900, 1600),
  photo('van-town', 1600, 900),
  photo('van-palms', 900, 1600),
  photo('van-roadside', 900, 1600),
  photo('van-night', 900, 1600),
];

export default DEFAULT_PHOTOS;
