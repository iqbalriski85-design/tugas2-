var trackingApp = new Vue({
    el: '#app',

    data: {
        // 1. SUMBER DATA
        pengirimanList: [],
        paketList: [],
        trackingData: [],

        // 2. STATE FORM
        form: {
            noDO: '',
            nim: '',
            nama: '',
            ekspedisi: '',
            paket: '',
            tanggalKirim: '',
            total: 0
        },
        
        selectedPaket: '',
        totalHarga: 0,
        currentYear: new Date().getFullYear(),
        sequence: 1,

        // 3. MODAL HISTORY
        showHistoryModal: false,
        historyModalData: {
            noDO: '', nama: '', nim: '', ekspedisi: '', paket: '',
            namaPaket: '', tanggalKirim: '', total: 0, perjalanan: []
        },

        // 4. MODAL KONFIRMASI & NOTIFIKASI (BARU!)
        showConfirmModal: false,
        confirmMessage: '',
        itemToDelete: null,
        showNotification: false,
        notificationType: 'success',
        notificationMessage: '',
        notificationIcon: '✅'
    },

    computed: {
        nextDO() {
            let maxSeq = 0;
            this.trackingData.forEach(item => {
                const match = item.noDO.match(/DO(\d{4})-(\d+)/);
                if (match) {
                    const year = parseInt(match[1]);
                    const seq = parseInt(match[2]);
                    if (year === this.currentYear && seq > maxSeq) maxSeq = seq;
                }
            });
            this.sequence = maxSeq + 1;
            return `DO${this.currentYear}-${String(this.sequence).padStart(3, '0')}`;
        }
    },

    watch: {
        selectedPaket: {
            handler(newPaket) {
                if (newPaket) {
                    this.totalHarga = newPaket.harga;
                    this.form.total = newPaket.harga;
                    this.form.paket = newPaket.kode;
                } else {
                    this.totalHarga = 0;
                    this.form.total = 0;
                    this.form.paket = '';
                }
            },
            deep: true
        },
        trackingData: {
            handler(newVal) {
                console.log('📊 Data Tracking Berubah! Total DO:', newVal.length);
            },
            deep: true
        }
    },

    methods: {
        formatRupiah(angka) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
        },

        setTodayDate() {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            this.form.tanggalKirim = `${yyyy}-${mm}-${dd}`;
        },

        resetForm() {
            this.form = {
                noDO: this.nextDO, nim: '', nama: '', ekspedisi: '',
                paket: '', tanggalKirim: '', total: 0
            };
            this.selectedPaket = null;
            this.totalHarga = 0;
            this.setTodayDate();
        },

        // NOTIFICATION HELPER
        showNotif(message, type = 'success') {
            this.notificationMessage = message;
            this.notificationType = type;
            this.notificationIcon = type === 'success' ? '✅' : '⚠️';
            this.showNotification = true;
            setTimeout(() => { this.showNotification = false; }, 3000);
        },

        // CONFIRM MODAL METHODS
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
                this.trackingData = this.trackingData.filter(item => item.noDO !== this.itemToDelete);
                this.closeConfirmModal();
                this.showNotif('🗑️ Data DO berhasil dihapus.', 'success');
                this.$nextTick(() => { this.form.noDO = this.nextDO; });
            }
        },

        simpanTracking() {
            if (!this.form.nim || !this.form.nama || !this.form.ekspedisi || !this.selectedPaket || !this.form.tanggalKirim) {
                this.showNotif('⚠️ Mohon lengkapi semua field wajib!', 'error');
                return;
            }

            const newTracking = {
                noDO: this.form.noDO,
                nim: this.form.nim,
                nama: this.form.nama,
                status: 'Dalam Perjalanan',
                ekspedisi: this.form.ekspedisi,
                tanggalKirim: this.form.tanggalKirim,
                kodePaket: this.form.paket,
                namaPaket: this.selectedPaket.nama,
                total: this.totalHarga,
                perjalanan: [
                    { 
                        waktu: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }), 
                        keterangan: `DO Dibuat. Paket: ${this.selectedPaket.nama} (${this.selectedPaket.isi.length} item)` 
                    }
                ]
            };

            this.trackingData.push(newTracking);
            
            this.trackingData.sort((a, b) => {
                const numA = parseInt(a.noDO.split('-')[1]) || 0;
                const numB = parseInt(b.noDO.split('-')[1]) || 0;
                return numA - numB;
            });
            
            this.showNotif(`Delivery Order ${this.form.noDO} berhasil ditambahkan!`, 'success');
            this.resetForm();
        },

        // GANTI confirm() DENGAN MODAL CUSTOM
        hapusTracking(noDO) {
            this.itemToDelete = noDO;
            this.showConfirmMsg(`Apakah Anda yakin ingin menghapus <strong>${noDO}</strong>?<br><br><small>Tindakan ini tidak dapat dibatalkan.</small>`);
        },

        openHistoryModal(item) {
            this.historyModalData = {
                noDO: item.noDO, nama: item.nama, nim: item.nim,
                ekspedisi: item.ekspedisi, paket: item.paket,
                namaPaket: item.namaPaket || item.paket,
                tanggalKirim: item.tanggalKirim, total: item.total,
                perjalanan: item.perjalanan || []
            };
            this.showHistoryModal = true;
            document.body.style.overflow = 'hidden';
        },

        closeHistoryModal() {
            this.showHistoryModal = false;
            document.body.style.overflow = '';
        }
    },

    mounted() {
        console.log(' Aplikasi Tracking Vue.js dimulai...');
        this.pengirimanList = typeof pengirimanList !== 'undefined' ? pengirimanList : [];
        this.paketList = typeof paket !== 'undefined' ? paket : [];

        const trackingObj = typeof tracking !== 'undefined' ? tracking : {};
        for (let key in trackingObj) {
            const item = trackingObj[key];
            item.noDO = key;
            item.kodePaket = item.paket || '';
            const foundPaket = this.paketList.find(p => p.kode === item.paket);
            item.namaPaket = foundPaket ? foundPaket.nama : 'Paket Custom';
            this.trackingData.push(item);
        }

        this.trackingData.sort((a, b) => {
            const numA = parseInt(a.noDO.split('-')[1]) || 0;
            const numB = parseInt(b.noDO.split('-')[1]) || 0;
            return numA - numB;
        });

        this.setTodayDate();
        this.form.noDO = this.nextDO;
        console.log('📦 Data tracking dimuat:', this.trackingData.length, 'item');
    }
});