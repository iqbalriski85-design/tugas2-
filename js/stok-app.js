/* ==========================================================================
   FILE: js/stok-app.js - FINAL FIXED VERSION
   ========================================================================== */

var app = new Vue({
    el: '#app',

    data: {
        // 1. SUMBER DATA
        upbjjList: typeof upbjjList !== 'undefined' ? upbjjList : [],
        kategoriList: typeof kategoriList !== 'undefined' ? kategoriList : [],
        stok: typeof stok !== 'undefined' ? JSON.parse(JSON.stringify(stok)) : [],

        // 2. STATE UI
        showForm: false,
        isEditing: false,
        editingIndex: null,

        // 3. FILTER & SORT
        filters: {
            upbjj: '',
            kategori: '',
            stokMenipis: false,
            stokKosong: false
        },
        sort: {
            by: 'judul',
            order: 'asc'
        },

        // 4. FORM MODEL
        form: {
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: 0,
            qty: 0,
            safety: 0,
            catatanHTML: '',
            cover: ''
        },

        // 5. VALIDASI
        errors: {},

        // 6. MODAL PREVIEW GAMBAR
        showPreviewModal: false,
        previewItem: { judul: '', kode: '', qty: 0, cover: '' },

        // 7. MODAL KONFIRMASI & NOTIFIKASI
        showConfirmModal: false,
        confirmMessage: '',
        itemToDelete: null,
        showNotification: false,
        notificationType: 'success',
        notificationMessage: '',
        notificationIcon: '✅'
    },

    computed: {
        availableKategori() {
            if (!this.filters.upbjj) return this.kategoriList;
            return this.kategoriList.filter(kat => {
                return this.stok.some(item => item.upbjj === this.filters.upbjj && item.kategori === kat);
            });
        },

        filteredAndSortedStok() {
            let result = this.stok.filter(item => {
                const matchUpbjj = this.filters.upbjj ? item.upbjj === this.filters.upbjj : true;
                const matchKategori = this.filters.kategori ? item.kategori === this.filters.kategori : true;
                const matchMenipis = this.filters.stokMenipis ? item.qty < item.safety : true;
                const matchKosong = this.filters.stokKosong ? item.qty === 0 : true;
                return matchUpbjj && matchKategori && matchMenipis && matchKosong;
            });

            return result.sort((a, b) => {
                let valA = a[this.sort.by];
                let valB = b[this.sort.by];
                if (this.sort.by === 'qty' || this.sort.by === 'harga' || this.sort.by === 'safety') {
                    valA = Number(valA) || 0;
                    valB = Number(valB) || 0;
                } else if (typeof valA === 'string') {
                    valA = valA.toLowerCase();
                    valB = valB.toLowerCase();
                }
                if (valA < valB) return this.sort.order === 'asc' ? -1 : 1;
                if (valA > valB) return this.sort.order === 'asc' ? 1 : -1;
                return 0;
            });
        }
    },

    watch: {
        'filters.upbjj': function(newVal) {
            if (!newVal) {
                this.filters.kategori = '';
            } else {
                const isKategoriValid = this.availableKategori.includes(this.filters.kategori);
                if (!isKategoriValid) this.filters.kategori = '';
            }
        },
        stok: {
            handler: function(newVal) {
                console.log('📊 Data Stok Berubah! Total data:', newVal.length);
            },
            deep: true
        }
    },

    methods: {
        formatRupiah(angka) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
        },

        resetFilters() {
            this.filters = { upbjj: '', kategori: '', stokMenipis: false, stokKosong: false };
            this.sort = { by: 'judul', order: 'asc' };
        },

        startAdd() {
            this.isEditing = false;
            this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '', cover: '' };
            this.errors = {};
            this.showForm = true;
        },

        startEdit(item) {
            this.isEditing = true;
            this.form = JSON.parse(JSON.stringify(item)); 
            this.errors = {};
            this.showForm = true;
        },

        cancelForm() {
            this.showForm = false;
            this.errors = {};
        },

        validate() {
            let isValid = true;
            this.errors = {};
            if (!this.form.kode) { this.errors.kode = 'Kode wajib diisi'; isValid = false; }
            if (!this.form.judul) { this.errors.judul = 'Judul wajib diisi'; isValid = false; }
            if (!this.form.kategori) { this.errors.kategori = 'Kategori wajib dipilih'; isValid = false; }
            if (!this.form.upbjj) { this.errors.upbjj = 'UT-Daerah wajib dipilih'; isValid = false; }
            if (!this.form.lokasiRak) { this.errors.lokasiRak = 'Lokasi Rak wajib diisi'; isValid = false; }
            if (this.form.harga <= 0) { this.errors.harga = 'Harga harus > 0'; isValid = false; }
            if (this.form.qty < 0) { this.errors.qty = 'Stok tidak boleh negatif'; isValid = false; }
            if (this.form.safety < 0) { this.errors.safety = 'Safety stock tidak boleh negatif'; isValid = false; }
            return isValid;
        },

        // NOTIFICATION SYSTEM
        showNotif(message, type = 'success') {
            this.notificationMessage = message;
            this.notificationType = type;
            this.notificationIcon = type === 'success' ? '✅' : '⚠️';
            this.showNotification = true;
            setTimeout(() => { this.showNotification = false; }, 3000);
        },

        // CONFIRM MODAL
        showConfirmMsg(message) {
            this.confirmMessage = message;
            this.showConfirmModal = true;
        },

        closeConfirmModal() {
            this.showConfirmModal = false;
            this.itemToDelete = null;
        },

        executeDelete() {
            if (this.itemToDelete) {
                this.stok = this.stok.filter(x => x.kode !== this.itemToDelete);
                this.closeConfirmModal();
                this.showNotif('🗑️ Data berhasil dihapus.', 'success');
            }
        },

        confirmDelete(item) {
            this.itemToDelete = item.kode;
            this.showConfirmMsg(`Apakah Anda yakin ingin menghapus bahan ajar <strong>${item.kode}</strong>?<br><br><small>Tindakan ini tidak dapat dibatalkan.</small>`);
        },

        handleFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            if (!file.type.match('image.*')) {
                this.showNotif('⚠️ File harus berupa gambar!', 'error');
                return;
            }
            const reader = new FileReader();
            const vm = this;
            reader.onload = function(e) { vm.form.cover = e.target.result; };
            reader.readAsDataURL(file);
        },

        removeImage() {
            this.form.cover = '';
            if (this.$refs.fileInput) this.$refs.fileInput.value = '';
        },

        submitForm() {
            if (!this.validate()) {
                this.showNotif('⚠️ Mohon lengkapi data dengan benar!', 'error');
                return;
            }
            if (this.isEditing) {
                const index = this.stok.findIndex(item => item.kode === this.form.kode);
                if (index !== -1) {
                    this.$set(this.stok, index, this.form);
                    this.showNotif('Data berhasil diupdate!', 'success');
                }
            } else {
                const isDuplicate = this.stok.some(item => item.kode === this.form.kode);
                if (isDuplicate) {
                    this.errors.kode = 'Kode sudah terdaftar!';
                    this.showNotif('Kode sudah terdaftar!', 'error');
                    return;
                }
                this.stok.push(this.form);
                this.showNotif('Stok berhasil ditambahkan!', 'success');
            }
            this.cancelForm();
        },

        viewImage(item) {
            this.previewItem = { judul: item.judul || 'Preview', kode: item.kode || '', qty: item.qty || 0, cover: item.cover || '' };
            this.showPreviewModal = true;
            document.body.style.overflow = 'hidden';
        },

        closePreviewModal() {
            this.showPreviewModal = false;
            document.body.style.overflow = '';
        },

        insertFormat(tag) {
            const textarea = document.getElementById('formCatatan');
            if (!textarea) return;
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const text = textarea.value;
            const selectedText = text.substring(start, end);
            if (selectedText) {
                const before = text.substring(0, start);
                const after = text.substring(end);
                textarea.value = `${before}<${tag}>${selectedText}</${tag}>${after}`;
            } else {
                const before = text.substring(0, start);
                const after = text.substring(end);
                textarea.value = `${before}<${tag}></${tag}>${after}`;
                setTimeout(() => {
                    const newPos = start + tag.length + 2;
                    textarea.setSelectionRange(newPos, newPos);
                    textarea.focus();
                }, 0);
            }
            this.form.catatanHTML = textarea.value;
        }
    }
});