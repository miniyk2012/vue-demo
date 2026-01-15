<script setup>
import { ref, reactive } from "vue";

// --- 原有的例子 ---
const name = ref("John");
const salary = ref(1000);

const addSalary = () => {
  salary.value++;
};

// --- 新增的 v-model 示例 ---

// ref() 用来创建一个响应式变量。
// 这里的变量将用于和模板中的表单元素进行双向绑定。

// 用于绑定 <textarea> 的内容
const message = ref('');

// 用于绑定单个复选框的选中状态 (true/false)
const checked = ref(false);

// 用于绑定多个复选框的选中值 (一个数组)
const checkedNames = ref([]);

// 用于绑定单选按钮组的选中值
const picked = ref('');
// 用于显示隐藏对象
const show = ref(true);

// 用于绑定单选下拉框的选中值
const selected = ref('');

// 用于绑定多选下拉框的选中值 (一个数组)
const multiSelected = ref([]);

// 新增: 用于对象绑定
const formState = reactive({
  username: 'user123',
  email: 'user@example.com',
  skills: ["python", "javascript", "vue"]
});

function reverse() {
  formState.username = formState.username.split('').reverse().join('');
}

</script>

<template>
  <!-- v-model: 双向数据绑定 -->
  <!-- 简单来说，就是将 script 中的变量和页面中的表单元素“捆绑”在一起 -->
  <!-- 表单元素的值改变，script 中的变量会跟着变 -->
  <!-- script 中的变量被修改，表单元素的值也会跟着变 -->

  <h2>文本输入 (Text Input)</h2>
  <!-- v-model 将输入框的 value 和 script 中的 'name' 变量绑定 -->
  <input type="text" v-model="name" />
  <p>姓名: {{ name }}</p>
  <hr>

  <h2>文本域 (Textarea)</h2>
  <!-- v-model 同样适用于多行的 textarea -->
  <textarea v-model="message" placeholder="请输入多行文本"></textarea>
  <p style="white-space: pre-line;">消息是: {{ message }}</p>
  <hr>

  <h2>单个复选框 (Single Checkbox)</h2>
  <!-- 对于单个复选框, v-model 绑定的是一个布尔值 (true/false) -->
  <input type="checkbox" id="checkbox" v-model="checked" />
  <label for="checkbox">选中状态: {{ checked }}</label>
  <hr>

  <h2>多个复选框 (Multi Checkbox)</h2>
  <!-- 对于多个复选框, v-model 会将选中项的 value 添加到一个数组中 -->
  <!-- 这里我们将 v-model 都绑定到 'checkedNames' 数组 -->
  <input type="checkbox" id="jack" value="Jack" v-model="checkedNames">
  <label for="jack">Jack</label>
  <input type="checkbox" id="john" value="John" v-model="checkedNames">
  <label for="john">John</label>
  <input type="checkbox" id="mike" value="Mike" v-model="checkedNames">
  <label for="mike">Mike</label>
  <p>选中的名字: {{ checkedNames }}</p>
  <hr>

  <h2>单选按钮 (Radio)</h2>
  <!-- 对于单选按钮, v-model 会将选中项的 value 存到 'picked' 变量中 -->
  <input type="radio" id="one" value="One" v-model="picked" />
  <label for="one">One</label>
  <br />
  <input type="radio" id="two" value="Two" v-model="picked" />
  <label for="two">Two</label>
  <br />
  <span>选择的是: {{ picked }}</span>
  <hr>

  <h2>下拉选择 (Select)</h2>
  <!-- 对于下拉框, v-model 会将选中的 <option> 的 value 存到 'selected' 变量中 -->
  <select v-model="selected">
    <option disabled value="">请选择</option>
    <option>A</option>
    <option>B</option>
    <option>C</option>
  </select>
  <br>
  <span>选择的是: {{ selected }}</span>
  <hr>

  <h2>多选下拉 (Multi Select)</h2>
  <!-- 对于设置了 multiple 的多选下拉框, v-model 会将选中项的 value 绑定到一个数组 -->
  <select v-model="multiSelected" multiple style="width:100px;">
    <option>选项A</option>
    <option>选项B</option>
    <option>选项C</option>
  </select>
  <br>
  <span>选择的是: {{ multiSelected }}</span>
  <hr>

  <h2>对象绑定 (Object Binding)</h2>
  <!-- v-model 也可以直接绑定到对象的属性上 -->
  <dev v-show="show">
  <label for="username">用户名:</label>
  <input type="text" id="username" v-model="formState.username">
  <br>
  <label for="email">邮箱:</label>
  <input type="email" id="email" v-model="formState.email">
  <br>
  <pre>{{ formState }}</pre>
  <hr>
  </dev>
  <button @click="show = !show">隐藏或显示</button>

  <!-- 原有的 -->
  <h2>原有的例子</h2>
  <input type="text" v-model="salary" /> <p>工资: {{ salary }}</p>
  <button @click=addSalary>增加工资</button>

  <button @click="reverse" style="margin-left: 20px;">反转用户名</button>

  <p>技术: <span v-for="skill in formState.skills" :key="skill">{{ skill }}</span></p>
</template>

<style scoped>
/* Base container styling */
:global(#app) {
  max-width: 768px;
  margin: 40px auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  line-height: 1.6;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

h2 {
  color: #2c3e50;
  margin-top: 2rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid #eaecef;
  padding-bottom: 0.5rem;
}

hr {
  margin: 2rem 0;
  border: 0;
  border-top: 1px solid #e2e8f0;
}

input[type="text"],
textarea,
select {
  width: 100%;
  padding: 10px 14px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
  font-size: 1rem;
  transition: border-color 0.2s;
}

input[type="text"]:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: #42b983;
}

input[type="checkbox"],
input[type="radio"] {
  margin-right: 8px;
  transform: scale(1.1);
}

button {
  background-color: #42b983;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #369a6e;
}

label {
  margin-right: 1rem;
  vertical-align: middle;
}

p, span {
  color: #333;
}

span {
  display: inline-block;
  margin-top: 10px;
}
</style>
