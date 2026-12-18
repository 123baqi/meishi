<template>
  <div class="login-page">
    <div class="login-card">
      <h2>🍜 美食管理平台</h2>
      <p class="sub-title">欢迎来到美食后台系统</p>
      <div class="label-title">登录身份</div>
      <div class="role-tabs">
        <div
          v-for="item in roleList"
          :key="item.value"
          class="role-tab"
          :class="{ active: loginRole === item.value }"
          @click="loginRole = item.value"
        >
          <span>{{ item.label }}</span>
        </div>
      </div>
      <div class="form-item">
        <label>账号</label>
        <input
          v-model="account"
          type="text"
          placeholder="请输入账号，演示账号：admin"
          @keyup.enter="handleLogin"
        />
      </div>
      <div class="form-item">
        <label>密码</label>
        <div class="pwd-wrap">
          <input
            v-model="password"
            :type="showPwd ? 'text' : 'password'"
            placeholder="请输入登录密码,密码统一为：123456"
            @keyup.enter="handleLogin"
          />
          <span class="eye" @click="showPwd = !showPwd">{{ showPwd ? '👁' : '👁‍🗨' }}</span>
        </div>
      </div>
      <div class="row-extra">
        <label class="remember">
          <input v-model="remember" type="checkbox" />
          记住这台设备
        </label>
        <span class="forget">忘记密码?</span>
      </div>
      <button class="login-btn" @click="handleLogin" :disabled="loading">
        {{ loading ? "登录中..." : "🥗 登录系统" }}
      </button>
      <div class="tip-bottom">
        登录即同意《隐私说明》《数据使用规则》
      </div>
      <div class="error-msg" v-if="errorMsg">{{ errorMsg }}</div>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const loginRole = ref("view");
const account = ref("");
const password = ref("");
const showPwd = ref(false);
const remember = ref(true);
const loading = ref(false);
const errorMsg = ref("");
const roleList = [
  { label: "浏览", value: "view" },
  { label: "管理", value: "manage" },
];
const handleLogin = async () => {
  errorMsg.value = "";
  if (!account.value.trim()) {
    errorMsg.value = "请输入账号";
    return;
  }
  if (!password.value.trim()) {
    errorMsg.value = "请输入密码";
    return;
  }
  loading.value = true;
  setTimeout(() => {
    const userInfo = {
      account: account.value,
      role: loginRole.value,
      roleName: roleList.find((r) => r.value === loginRole.value).label,
      isManager: loginRole.value === "manage",
    };
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
    localStorage.setItem("token", "demo-token");
    router.replace("/");
    loading.value = false;
  }, 500);
};
const quickLogin = (role) => {
  const userInfo = {
    account: "体验账号",
    role,
    roleName: roleList.find((r) => r.value === role).label,
    isManager: role === "manage",
  };
  localStorage.setItem("userInfo", JSON.stringify(userInfo));
  localStorage.setItem("token", "demo-token");
  router.replace("/");
};
</script>
<style scoped>
.login-page {
  min-height: 100vh;
  /* 美食暖渐变背景：奶油+焦糖橙 */
  background: linear-gradient(135deg, #fff8ef 0%, #ffe8d0 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  position: relative;
}
/* 背景美食装饰元素 半透明 */
.login-page::before {
  content: "🍕🍔🍜🥘🍰🥟";
  position: absolute;
  inset: 0;
  font-size: 80px;
  opacity: 0.08;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  align-content: space-around;
  pointer-events: none;
}

.login-card {
  width: 100%;
  max-width: 440px;
  padding: 36px 32px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(204, 110, 50, 0.15);
  position: relative;
  z-index: 2;
}
h2 {
  font-size: 30px;
  margin: 0 0 8px;
  color: #c46b2c;
}
.sub-title {
  margin:0 0 16px;
  color:#885c3c;
}
.label-title {
  color: #704b32;
  margin: 16px 0 10px;
}
.role-tabs {
  display: flex;
  gap: 4px;
  background: #fff2e4;
  border-radius: 999px;
  padding: 4px;
  margin-bottom: 24px;
}
.role-tab {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  border-radius: 999px;
  cursor: pointer;
  font-size: 16px;
  color:#774f33;
}
.role-tab.active {
  background: #ff8c42;
  color: #ffffff;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(220,100,30,0.2);
}
.form-item {
  margin-bottom: 18px;
}
.form-item label {
  display: block;
  margin-bottom: 6px;
  color: #5a3c28;
  font-weight: 500;
}
.form-item input {
  width: 100%;
  box-sizing: border-box;
  padding: 13px 16px;
  border: 1px solid #f0cdb4;
  border-radius: 12px;
  font-size: 16px;
  background:#fffbf7;
}
.form-item input:focus {
  outline: none;
  border-color: #ff8c42;
}
.pwd-wrap {
  position: relative;
}
.eye {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color:#b47b53;
}
.row-extra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
  font-size: 14px;
}
.remember {
  color: #66442e;
}
.forget {
  color: #e07028;
  cursor: pointer;
}
.login-btn {
  width: 100%;
  padding: 14px;
  background-color: #ff7b30;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}
.login-btn:hover:not(:disabled) {
  background-color:#e66c24;
}
.login-btn:disabled {
  background: #ffb380;
  cursor: not-allowed;
}
.tip-bottom {
  text-align: center;
  margin-top: 24px;
  color: #997358;
  font-size: 14px;
}
.error-msg {
  margin-top: 12px;
  color: #d32f2f;
  text-align: center;
}
</style>
