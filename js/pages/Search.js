const Search = {
  template: `
    <div>
      <h2 class="text-xl font-bold mb-2">🔍 Pencarian</h2>
      <input type="text" placeholder="Cari sesuatu..."
             class="border rounded-full w-full p-3 focus:ring-2 focus:ring-indigo-400 outline-none">
      
      <ul v-for="todo in todos" class="list-disc">  
          <li>{{todo.title}}n</li> 
      </ul>
    </div>
  `,

  // 🧠 Data lokal untuk komponen ini
  data() {
    return {
       todos : null
    };
  },

  // ⚙️ Method khusus komponen ini
  methods: {
    searchData() {
     
    },
    loadData() {
      console.log('load data')
       fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => response.json())
        .then(json =>this.todos = json)
    }
  },
  mounted() {
    this.loadData()
  },
};
