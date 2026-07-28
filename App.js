import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, SafeAreaView, StatusBar, FlatList,
  ActivityIndicator, Alert, Modal, KeyboardAvoidingView, Platform
} from 'react-native';

const C = {
  bg: '#0a0a0a', surface: '#1a1a1a', card: '#1e1e1e',
  border: '#2a2a2a', gold: '#f59e0b', white: '#f5f0e8',
  muted: '#777770', success: '#10b981', danger: '#ef4444',
};

const GENRES = ['Mafia','Romance','Dark Romance','Fantasy','Horror',
  'Mystery','Thriller','CEO','College','Royal','Historical','Sci-Fi'];

// ── LANDING ──────────────────────────────────────────────────────────────────
function Landing({ onStart }) {
  return (
    <SafeAreaView style={{ flex:1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text style={{ color: C.gold, fontSize: 12, fontWeight: '700', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 32, marginTop: 8 }}>
          ✦ PURPLE QUILL STUDIOS
        </Text>
        <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.gold, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, alignSelf: 'flex-start', marginBottom: 20 }}>
          <Text style={{ color: C.gold, fontSize: 12, fontWeight: '600' }}>✦ AI-Powered Creative Writing</Text>
        </View>
        <Text style={{ color: C.white, fontSize: 34, fontWeight: '900', lineHeight: 42, marginBottom: 4 }}>Every Story Begins</Text>
        <Text style={{ color: C.gold, fontSize: 34, fontWeight: '900', lineHeight: 42, marginBottom: 16 }}>With Imagination</Text>
        <Text style={{ color: C.muted, fontSize: 15, lineHeight: 24, marginBottom: 32 }}>
          QuillMind AI is your intelligent writing partner — it remembers every character, every plot twist, and every world you build.
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border, paddingVertical: 20, marginBottom: 32 }}>
          {[['10+','AI Models'],['18+','Genres'],['∞','Stories']].map(([n,l]) => (
            <View key={l} style={{ alignItems: 'center' }}>
              <Text style={{ color: C.gold, fontSize: 26, fontWeight: '900' }}>{n}</Text>
              <Text style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>{l}</Text>
            </View>
          ))}
        </View>
        <Text style={{ color: C.white, fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Features</Text>
        {[
          ['✦','AI Writing Partner','Brainstorm, continue, rewrite stories with AI.'],
          ['◈','Story Creator','Chapters, genres, styles — build your universe.'],
          ['◉','Character Memory','Characters never forget their personality.'],
          ['◆','Smart Buttons','Continue, Plot Twist, Romance — one tap.'],
          ['◇','Export Stories','Download as PDF or TXT from your dashboard.'],
        ].map(([icon, title, desc]) => (
          <View key={title} style={{ flexDirection: 'row', backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: C.border }}>
            <Text style={{ color: C.gold, fontSize: 18, marginRight: 12, marginTop: 2 }}>{icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: C.white, fontSize: 14, fontWeight: '700', marginBottom: 2 }}>{title}</Text>
              <Text style={{ color: C.muted, fontSize: 13, lineHeight: 18 }}>{desc}</Text>
            </View>
          </View>
        ))}
        <Text style={{ color: C.white, fontSize: 18, fontWeight: '700', marginTop: 16, marginBottom: 12 }}>Write Any Genre</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {GENRES.map(g => (
            <View key={g} style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.border, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, marginBottom: 8 }}>
              <Text style={{ color: C.muted, fontSize: 13 }}>{g}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity onPress={onStart} style={{ backgroundColor: C.gold, borderRadius: 12, padding: 18, alignItems: 'center', marginTop: 24 }} activeOpacity={0.85}>
          <Text style={{ color: C.bg, fontSize: 16, fontWeight: '900' }}>✦ Start Writing for Free</Text>
        </TouchableOpacity>
        <Text style={{ color: C.muted, fontSize: 11, textAlign: 'center', marginTop: 16 }}>© 2025 Purple Quill Studios</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────────────────────
const STORIES = [
  { id:'1', title:'The Mafia King', genre:'Mafia', status:'writing', words:12450, chapters:5, updated:'2 hours ago' },
  { id:'2', title:'Moonlit Secrets', genre:'Romance', status:'draft', words:3200, chapters:2, updated:'Yesterday' },
  { id:'3', title:'Shadow Throne', genre:'Fantasy', status:'completed', words:45000, chapters:18, updated:'3 days ago' },
];

function Dashboard({ onStory, onChat, onBack }) {
  const [stories, setStories] = useState(STORIES);
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Romance');

  const sColor = s => s === 'completed' ? C.success : s === 'writing' ? C.gold : C.muted;

  const create = () => {
    if (!title.trim()) { Alert.alert('Title required'); return; }
    const s = { id: String(Date.now()), title, genre, status:'draft', words:0, chapters:1, updated:'Just now' };
    setStories(p => [s,...p]);
    setTitle(''); setModal(false);
    onStory(s);
  };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:16, borderBottomWidth:1, borderBottomColor:C.border }}>
        <View>
          <Text style={{ color:C.white, fontSize:18, fontWeight:'800' }}>My Stories ✦</Text>
          <Text style={{ color:C.muted, fontSize:12, marginTop:2 }}>Purple Quill Studios</Text>
        </View>
        <TouchableOpacity onPress={onBack} style={{ backgroundColor:C.surface, borderWidth:1, borderColor:C.border, borderRadius:8, paddingHorizontal:10, paddingVertical:6 }}>
          <Text style={{ color:C.muted, fontSize:12 }}>← Exit</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection:'row', gap:10, padding:16 }}>
        <TouchableOpacity onPress={() => setModal(true)} style={{ flex:1, backgroundColor:C.gold, borderRadius:10, padding:14, alignItems:'center' }} activeOpacity={0.85}>
          <Text style={{ color:C.bg, fontSize:14, fontWeight:'800' }}>✦ New Story</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onChat} style={{ flex:1, borderWidth:1, borderColor:C.gold, borderRadius:10, padding:14, alignItems:'center' }} activeOpacity={0.85}>
          <Text style={{ color:C.gold, fontSize:14, fontWeight:'800' }}>◈ AI Chat</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={stories}
        keyExtractor={i => i.id}
        contentContainerStyle={{ paddingHorizontal:16, paddingBottom:32 }}
        renderItem={({ item:s }) => (
          <TouchableOpacity onPress={() => onStory(s)} style={{ backgroundColor:C.card, borderRadius:12, padding:16, marginBottom:10, borderWidth:1, borderColor:C.border }} activeOpacity={0.85}>
            <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
              <Text style={{ color:C.white, fontSize:16, fontWeight:'700', flex:1, marginRight:8 }} numberOfLines={1}>{s.title}</Text>
              <View style={{ borderWidth:1, borderColor:sColor(s.status), borderRadius:10, paddingHorizontal:8, paddingVertical:3 }}>
                <Text style={{ color:sColor(s.status), fontSize:10, fontWeight:'700', textTransform:'uppercase' }}>{s.status}</Text>
              </View>
            </View>
            <Text style={{ color:C.gold, fontSize:12, fontWeight:'600', marginBottom:8 }}>{s.genre}</Text>
            <View style={{ flexDirection:'row', gap:12, marginBottom:12 }}>
              <Text style={{ color:C.muted, fontSize:12 }}>📖 {s.words.toLocaleString()} words</Text>
              <Text style={{ color:C.muted, fontSize:12 }}>📚 {s.chapters} ch</Text>
              <Text style={{ color:C.muted, fontSize:12 }}>🕐 {s.updated}</Text>
            </View>
            <View style={{ flexDirection:'row', gap:8 }}>
              <TouchableOpacity onPress={() => onStory(s)} style={{ flex:1, backgroundColor:C.surface, borderRadius:8, padding:8, alignItems:'center', borderWidth:1, borderColor:C.border }}>
                <Text style={{ color:C.white, fontSize:13, fontWeight:'600' }}>✏️ Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert('Export','PDF & TXT export available in full version!')} style={{ flex:1, backgroundColor:C.surface, borderRadius:8, padding:8, alignItems:'center', borderWidth:1, borderColor:C.border }}>
                <Text style={{ color:C.white, fontSize:13, fontWeight:'600' }}>📤 Export</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
      <Modal visible={modal} transparent animationType="slide">
        <View style={{ flex:1, backgroundColor:'rgba(0,0,0,0.8)', justifyContent:'flex-end' }}>
          <View style={{ backgroundColor:C.card, borderTopLeftRadius:20, borderTopRightRadius:20, padding:24, borderTopWidth:1, borderTopColor:C.border }}>
            <Text style={{ color:C.gold, fontSize:20, fontWeight:'900', marginBottom:16 }}>✦ New Story</Text>
            <TextInput style={{ backgroundColor:C.surface, color:C.white, borderWidth:1, borderColor:C.border, borderRadius:10, padding:14, fontSize:15, marginBottom:16 }} placeholder="Story title..." placeholderTextColor={C.muted} value={title} onChangeText={setTitle} />
            <Text style={{ color:C.muted, fontSize:13, fontWeight:'600', marginBottom:8 }}>Genre</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom:16 }}>
              {GENRES.map(g => (
                <TouchableOpacity key={g} onPress={() => setGenre(g)} style={{ backgroundColor: genre===g ? C.gold : C.surface, borderWidth:1, borderColor: genre===g ? C.gold : C.border, borderRadius:16, paddingHorizontal:12, paddingVertical:6, marginRight:8 }}>
                  <Text style={{ color: genre===g ? C.bg : C.muted, fontSize:13, fontWeight:'600' }}>{g}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View style={{ flexDirection:'row', gap:12 }}>
              <TouchableOpacity onPress={() => setModal(false)} style={{ flex:1, borderWidth:1, borderColor:C.border, borderRadius:10, padding:14, alignItems:'center' }}>
                <Text style={{ color:C.muted, fontSize:15, fontWeight:'600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={create} style={{ flex:1, backgroundColor:C.gold, borderRadius:10, padding:14, alignItems:'center' }}>
                <Text style={{ color:C.bg, fontSize:15, fontWeight:'900' }}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ── STORY EDITOR ──────────────────────────────────────────────────────────────
function Editor({ story, onBack }) {
  const [tab, setTab] = useState('write');
  const [text, setText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiText, setAiText] = useState('');
  const [chars, setChars] = useState([]);
  const [showCharForm, setShowCharForm] = useState(false);
  const [cName, setCName] = useState('');
  const [cRole, setCRole] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [mems, setMems] = useState([]);
  const [newMem, setNewMem] = useState('');

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const AI_ACTIONS = [
    { label:'▶ Continue', reply:'\n\nThe silence between them stretched like a held breath. She turned toward the window, watching rain trace paths down the glass, each drop a small surrender. He hadn\'t moved. She could feel his gaze on her back — steady, patient, impossible to ignore.\n\n"You should leave," she said softly.\n\n"I know," he replied. But he didn\'t.' },
    { label:'🔀 Plot Twist', reply:'\n\nAnd then she saw it — the letter. It had been sitting on the table the entire time, unopened, bearing a seal she recognized with a cold jolt of dread. Her father\'s seal. The man who had been dead for fifteen years.\n\nHer hands trembled as she reached for it.' },
    { label:'💕 Romance', reply:'\n\nHe reached out slowly, his fingers barely grazing hers — just enough to make her breath catch. The world outside ceased to exist. There was only this: the warmth of his touch, the way his eyes searched hers for something she wasn\'t sure she was ready to give.\n\n"I\'ve been trying not to feel this," he admitted, his voice low.' },
    { label:'🌑 Dark Turn', reply:'\n\nThe truth hit her like ice water. Everything she\'d believed, every promise she\'d trusted — it had all been a carefully constructed lie. And the worst part? She had let it happen. She had wanted to believe.\n\nNow there was no going back. The game had changed entirely.' },
    { label:'✏️ Rewrite', reply:'\n\n[Rewritten] The words hung between them, heavy with meaning neither was ready to face. She exhaled slowly, steadying herself, before meeting his gaze with a calm she didn\'t feel. Whatever came next, she would face it — she always did.' },
    { label:'💬 Dialogue', reply:'\n\n"You knew," she said. It wasn\'t a question.\n\nHe didn\'t flinch. "I suspected."\n\n"That\'s not the same as telling me." Her voice was quiet — which somehow made it worse.\n\n"No," he agreed. "It\'s not."' },
  ];

  const runAI = async (reply) => {
    if (!text.trim()) { Alert.alert('Write something first!'); return; }
    setAiLoading(true); setAiText('');
    await new Promise(r => setTimeout(r, 1400));
    setAiText(reply); setAiLoading(false);
  };

  const TABS = [['write','✏️ Write'],['ai','✦ AI'],['chars','👤 Chars'],['mem','🧠 Memory']];

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={{ flexDirection:'row', alignItems:'center', padding:12, borderBottomWidth:1, borderBottomColor:C.border }}>
        <TouchableOpacity onPress={onBack} style={{ paddingRight:12 }}>
          <Text style={{ color:C.gold, fontSize:15, fontWeight:'700' }}>← Back</Text>
        </TouchableOpacity>
        <View style={{ flex:1 }}>
          <Text style={{ color:C.white, fontSize:15, fontWeight:'700' }} numberOfLines={1}>{story.title}</Text>
          <Text style={{ color:C.muted, fontSize:11 }}>{words} words · {story.genre}</Text>
        </View>
        <View style={{ backgroundColor:C.surface, paddingHorizontal:8, paddingVertical:4, borderRadius:8 }}>
          <Text style={{ color:C.success, fontSize:11, fontWeight:'700' }}>✓ Saved</Text>
        </View>
      </View>
      <View style={{ flexDirection:'row', borderBottomWidth:1, borderBottomColor:C.border }}>
        {TABS.map(([id,label]) => (
          <TouchableOpacity key={id} onPress={() => setTab(id)} style={{ flex:1, paddingVertical:11, alignItems:'center', borderBottomWidth:2, borderBottomColor: tab===id ? C.gold : 'transparent' }}>
            <Text style={{ color: tab===id ? C.gold : C.muted, fontSize:11, fontWeight:'700' }}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'write' && (
        <KeyboardAvoidingView style={{ flex:1 }} behavior={Platform.OS==='ios' ? 'padding' : undefined}>
          <TextInput style={{ flex:1, color:C.white, fontSize:16, lineHeight:26, padding:20, textAlignVertical:'top' }} multiline placeholder="Begin your story here... Let your imagination flow." placeholderTextColor={C.muted} value={text} onChangeText={setText} />
        </KeyboardAvoidingView>
      )}

      {tab === 'ai' && (
        <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16 }}>
          <Text style={{ color:C.gold, fontSize:18, fontWeight:'900', marginBottom:4 }}>✦ AI Writing Assistant</Text>
          <Text style={{ color:C.muted, fontSize:13, marginBottom:16 }}>Tap an action to enhance your story</Text>
          <View style={{ flexDirection:'row', flexWrap:'wrap', gap:10, marginBottom:20 }}>
            {AI_ACTIONS.map(a => (
              <TouchableOpacity key={a.label} onPress={() => runAI(a.reply)} style={{ backgroundColor:C.surface, borderWidth:1, borderColor:C.border, borderRadius:10, paddingHorizontal:16, paddingVertical:12, minWidth:'45%' }} activeOpacity={0.8}>
                <Text style={{ color:C.white, fontSize:14, fontWeight:'700', textAlign:'center' }}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {aiLoading && <View style={{ alignItems:'center', paddingVertical:24 }}><ActivityIndicator color={C.gold} size="large" /><Text style={{ color:C.muted, fontSize:14, marginTop:8 }}>QuillMind AI is writing...</Text></View>}
          {!!aiText && (
            <View style={{ backgroundColor:C.surface, borderRadius:12, padding:16, borderWidth:1, borderColor:C.gold }}>
              <Text style={{ color:C.gold, fontSize:11, fontWeight:'700', marginBottom:8, textTransform:'uppercase' }}>AI Suggestion</Text>
              <Text style={{ color:C.white, fontSize:15, lineHeight:24, marginBottom:16 }}>{aiText}</Text>
              <View style={{ flexDirection:'row', gap:10 }}>
                <TouchableOpacity onPress={() => { setText(p => p+aiText); setAiText(''); }} style={{ flex:1, backgroundColor:C.gold, borderRadius:8, padding:12, alignItems:'center' }}>
                  <Text style={{ color:C.bg, fontSize:14, fontWeight:'800' }}>✓ Apply</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setAiText('')} style={{ flex:1, backgroundColor:C.surface, borderRadius:8, padding:12, alignItems:'center', borderWidth:1, borderColor:C.border }}>
                  <Text style={{ color:C.muted, fontSize:14, fontWeight:'700' }}>✗ Discard</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      )}

      {tab === 'chars' && (
        <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16 }}>
          <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <Text style={{ color:C.white, fontSize:18, fontWeight:'800' }}>Characters</Text>
            <TouchableOpacity onPress={() => setShowCharForm(p => !p)} style={{ backgroundColor:C.gold, paddingHorizontal:14, paddingVertical:7, borderRadius:8 }}>
              <Text style={{ color:C.bg, fontSize:13, fontWeight:'800' }}>+ Add</Text>
            </TouchableOpacity>
          </View>
          {showCharForm && (
            <View style={{ backgroundColor:C.surface, borderRadius:12, padding:16, marginBottom:16, borderWidth:1, borderColor:C.border }}>
              {[['Name',cName,setCName],['Role (e.g. Protagonist)',cRole,setCRole]].map(([ph,val,set]) => (
                <TextInput key={ph} style={{ backgroundColor:C.card, color:C.white, borderWidth:1, borderColor:C.border, borderRadius:8, padding:12, fontSize:14, marginBottom:10 }} placeholder={ph} placeholderTextColor={C.muted} value={val} onChangeText={set} />
              ))}
              <TextInput style={{ backgroundColor:C.card, color:C.white, borderWidth:1, borderColor:C.border, borderRadius:8, padding:12, fontSize:14, marginBottom:10, height:80 }} placeholder="Description & backstory" placeholderTextColor={C.muted} value={cDesc} onChangeText={setCDesc} multiline />
              <TouchableOpacity onPress={() => { if(!cName.trim()) return; setChars(p=>[...p,{id:String(Date.now()),name:cName,role:cRole,desc:cDesc}]); setCName('');setCRole('');setCDesc('');setShowCharForm(false); }} style={{ backgroundColor:C.gold, borderRadius:8, padding:12, alignItems:'center' }}>
                <Text style={{ color:C.bg, fontSize:14, fontWeight:'800' }}>Save Character</Text>
              </TouchableOpacity>
            </View>
          )}
          {chars.length===0 && !showCharForm && <View style={{ alignItems:'center', paddingVertical:40 }}><Text style={{ fontSize:36, marginBottom:10 }}>👤</Text><Text style={{ color:C.white, fontSize:16, fontWeight:'700' }}>No Characters Yet</Text><Text style={{ color:C.muted, fontSize:13, textAlign:'center', marginTop:6 }}>Add characters to help AI write consistent personalities.</Text></View>}
          {chars.map(c => (
            <View key={c.id} style={{ backgroundColor:C.surface, borderRadius:10, padding:14, marginBottom:10, borderWidth:1, borderColor:C.border }}>
              <Text style={{ color:C.white, fontSize:16, fontWeight:'700' }}>{c.name}</Text>
              {!!c.role && <Text style={{ color:C.gold, fontSize:12, fontWeight:'600', marginTop:2 }}>{c.role}</Text>}
              {!!c.desc && <Text style={{ color:C.muted, fontSize:13, lineHeight:20, marginTop:6 }}>{c.desc}</Text>}
            </View>
          ))}
        </ScrollView>
      )}

      {tab === 'mem' && (
        <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16 }}>
          <Text style={{ color:C.white, fontSize:18, fontWeight:'800', marginBottom:4 }}>🧠 Story Memory</Text>
          <Text style={{ color:C.muted, fontSize:13, marginBottom:16 }}>Notes the AI will remember during writing</Text>
          <View style={{ flexDirection:'row', gap:10, marginBottom:16 }}>
            <TextInput style={{ flex:1, backgroundColor:C.surface, color:C.white, borderWidth:1, borderColor:C.border, borderRadius:10, padding:12, fontSize:14 }} placeholder="Add a world-building note..." placeholderTextColor={C.muted} value={newMem} onChangeText={setNewMem} />
            <TouchableOpacity onPress={() => { if(!newMem.trim()) return; setMems(p=>[...p,{id:String(Date.now()),text:newMem}]); setNewMem(''); }} style={{ width:44, backgroundColor:C.gold, borderRadius:10, alignItems:'center', justifyContent:'center' }}>
              <Text style={{ color:C.bg, fontSize:24, fontWeight:'900' }}>+</Text>
            </TouchableOpacity>
          </View>
          {mems.length===0 && <View style={{ alignItems:'center', paddingVertical:40 }}><Text style={{ fontSize:36, marginBottom:10 }}>🧠</Text><Text style={{ color:C.white, fontSize:16, fontWeight:'700' }}>No Memory Notes</Text><Text style={{ color:C.muted, fontSize:13, textAlign:'center', marginTop:6 }}>Add world-building notes, plot points, or character details.</Text></View>}
          {mems.map(m => (
            <View key={m.id} style={{ backgroundColor:C.surface, borderRadius:10, padding:14, marginBottom:8, borderWidth:1, borderColor:C.border, flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start' }}>
              <Text style={{ color:C.white, fontSize:14, lineHeight:20, flex:1, marginRight:10 }}>{m.text}</Text>
              <TouchableOpacity onPress={() => setMems(p=>p.filter(x=>x.id!==m.id))}><Text style={{ color:C.danger, fontSize:16 }}>✗</Text></TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

// ── AI CHAT ───────────────────────────────────────────────────────────────────
function Chat({ onBack }) {
  const [msgs, setMsgs] = useState([
    { id:'0', role:'ai', text:'✦ Welcome to QuillMind AI! I\'m your creative writing partner. Tell me your story idea, ask for plot suggestions, character development, or anything else. What are we writing today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const SMART = ['Continue Story','Plot Twist','Add Romance','Make It Dark','Character Idea','Dialogue Help'];
  const REPLIES = {
    'Continue Story': 'To continue your story, share your current content and I\'ll write the next scene! I\'ll match your tone, characters, and plot direction perfectly.',
    'Plot Twist': '3 plot twist ideas:\n\n1. The Betrayal — Someone trusted is secretly working against the protagonist.\n\n2. The Secret Identity — A key character has been hiding who they really are.\n\n3. The False Memory — Everything remembered about a key event is wrong.',
    'Add Romance': 'To add romance naturally:\n\n• Build tension through small moments — a lingering glance, an accidental touch\n• Use dialogue that says one thing but means another\n• Create situations where they must be physically close\n\nWant me to write a romantic scene?',
    'Make It Dark': 'To darken your story:\n\n• Raise the stakes — make failure devastating\n• Add moral ambiguity — no clear right or wrong\n• Show psychological toll on characters\n• Use weather and setting to reflect inner turmoil\n\nWhat\'s your current story about?',
    'Character Idea': 'Character concept:\n\nName: Elara Voss\nRole: Antagonist\nTrait: Genuinely believes she\'s the hero of her own story\nBackstory: Lost everything to someone who looked like your protagonist\nMotivation: Justice — or what she\'s convinced herself is justice',
    'Dialogue Help': 'Great dialogue tips:\n\n• Each character should have a distinct voice\n• Subtext is everything — characters rarely say what they mean\n• Use interruptions and pauses for tension\n• Avoid explaining things characters both already know\n\nShare a scene and I\'ll improve the dialogue!',
  };

  const send = async (txt) => {
    const t = txt || input.trim();
    if (!t) return;
    setInput('');
    setMsgs(p => [...p, { id:String(Date.now()), role:'user', text:t }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const reply = REPLIES[t] || `Great story direction! Every compelling story needs:\n\n• A character we deeply care about\n• Something they desperately want\n• An obstacle that seems impossible\n\nBased on what you shared, you have the foundation for something truly memorable. Which aspect would you like to develop — characters, plot, or world-building?`;
    setMsgs(p => [...p, { id:String(Date.now()+1), role:'ai', text:reply }]);
    setLoading(false);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated:true }), 100);
  };

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <View style={{ flexDirection:'row', alignItems:'center', padding:16, borderBottomWidth:1, borderBottomColor:C.border }}>
        <TouchableOpacity onPress={onBack} style={{ paddingRight:12 }}>
          <Text style={{ color:C.gold, fontSize:15, fontWeight:'700' }}>← Back</Text>
        </TouchableOpacity>
        <Text style={{ flex:1, color:C.gold, fontSize:18, fontWeight:'900', textAlign:'center' }}>✦ AI Chat</Text>
        <View style={{ width:8, height:8, borderRadius:4, backgroundColor:C.success }} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight:50, borderBottomWidth:1, borderBottomColor:C.border }} contentContainerStyle={{ paddingHorizontal:12, alignItems:'center' }}>
        {SMART.map(b => (
          <TouchableOpacity key={b} onPress={() => send(b)} style={{ backgroundColor:C.surface, borderWidth:1, borderColor:C.border, borderRadius:16, paddingHorizontal:14, paddingVertical:7, marginRight:8 }}>
            <Text style={{ color:C.gold, fontSize:13, fontWeight:'600' }}>{b}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView ref={scrollRef} style={{ flex:1 }} contentContainerStyle={{ padding:16 }}>
        {msgs.map(m => (
          <View key={m.id} style={{ marginBottom:14, alignSelf: m.role==='user' ? 'flex-end' : 'flex-start', maxWidth:'90%' }}>
            {m.role==='ai' && <Text style={{ color:C.gold, fontSize:10, fontWeight:'800', marginBottom:4, textTransform:'uppercase' }}>✦ QuillMind AI</Text>}
            <View style={{ backgroundColor: m.role==='user' ? C.gold : C.card, padding:14, borderRadius:16, borderBottomRightRadius: m.role==='user' ? 4 : 16, borderBottomLeftRadius: m.role==='ai' ? 4 : 16, borderWidth: m.role==='ai' ? 1 : 0, borderColor:C.border }}>
              <Text style={{ color: m.role==='user' ? C.bg : C.white, fontSize:15, lineHeight:22 }}>{m.text}</Text>
            </View>
          </View>
        ))}
        {loading && <View style={{ alignSelf:'flex-start', backgroundColor:C.card, padding:14, borderRadius:16, borderWidth:1, borderColor:C.border }}><ActivityIndicator color={C.gold} /></View>}
      </ScrollView>
      <KeyboardAvoidingView behavior={Platform.OS==='ios' ? 'padding' : undefined}>
        <View style={{ flexDirection:'row', padding:12, borderTopWidth:1, borderTopColor:C.border, gap:10, backgroundColor:C.bg }}>
          <TextInput style={{ flex:1, backgroundColor:C.surface, color:C.white, borderWidth:1, borderColor:C.border, borderRadius:12, padding:12, fontSize:15, maxHeight:100 }} placeholder="Ask anything about your story..." placeholderTextColor={C.muted} value={input} onChangeText={setInput} multiline />
          <TouchableOpacity onPress={() => send()} disabled={!input.trim()} style={{ width:46, height:46, backgroundColor: input.trim() ? C.gold : C.surface, borderRadius:12, alignItems:'center', justifyContent:'center', borderWidth: input.trim() ? 0 : 1, borderColor:C.border }}>
            <Text style={{ color: input.trim() ? C.bg : C.muted, fontSize:18, fontWeight:'900' }}>▶</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('landing');
  const [story, setStory] = useState(null);

  if (screen === 'landing') return <Landing onStart={() => setScreen('dashboard')} />;
  if (screen === 'chat') return <Chat onBack={() => setScreen('dashboard')} />;
  if (screen === 'editor' && story) return <Editor story={story} onBack={() => setScreen('dashboard')} />;
  return <Dashboard onStory={s => { setStory(s); setScreen('editor'); }} onChat={() => setScreen('chat')} onBack={() => setScreen('landing')} />;
}
