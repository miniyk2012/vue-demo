import {defineStore} from "pinia"


export const userStore = defineStore("userStore", {
    getters: {
        getUsername():string{
            return this.username.toUpperCase();
        }
    },
    actions: {
        changeUsername(value: string) {
            if (value && value.length<10) {
                this.username += value
            }
        }
    },
    state() {
        return {
            username: '--'
        }
    }
})