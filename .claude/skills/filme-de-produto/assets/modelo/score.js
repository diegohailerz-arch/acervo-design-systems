kit.score(function (S, T) {
// Versão da cue.json para o player do artifact (instrumentos do player, ver references/som.md).
S.tempo(120);
const E = (id, f) => S.scene(T[id], (n, at) => f((s, tr, len, m, v, ins) => n(tr, at(s), len * 2, m, v, ins)));
E('todos', p => {
  p(0, 'pad', 3.2, [50, 57, 66], .42, 'pad'); p(.15, 'fx', 1, null, .21, 'whoosh');
  p(2.6, 'fx', .4, 50, .55, 'error'); p(2.7, 'pad', 5, [50, 57, 62], .39, 'pad');
});
E('um', p => {
  p(.05, 'fx', 1.6, null, .42, 'whoosh'); p(1.65, 'fx', .2, null, .45, 'thump');
  p(1.8, 'lead', .4, 69, .5, 'celesta'); p(1.91, 'lead', 1.1, 74, .54, 'celesta');
});
E('fim', p => {
  p(0, 'fx', 2.4, 45, .4, 'riser'); p(.2, 'lead', 1, 78, .34, 'celesta');
  p(2.7, 'fx', 1.6, null, .7, 'impact'); p(2.7, 'pad', 4, [50, 57, 66, 69], .48, 'pad');
  p(3, 'keys', 1.2, 62, .45, 'felt'); p(3.5, 'keys', 1.2, 66, .45, 'felt'); p(4, 'keys', 1.2, 69, .45, 'felt');
});
S.master({ fadeOut: .8, loudness: -14 });
});
