<div id="top" align="center">
  <h1>📝 Baji Personal Notes App V2</h1>
  <p>
    Aplikasi pencatatan pribadi interaktif (Single Page Application) yang dibangun menggunakan React.js, ditenagai oleh RESTful API, dan dilengkapi dengan fitur Autentikasi serta Dark Mode.
    <br />
    <br />
    <a href="https://bajiff.github.io/baji-personal-app/"><strong>Lihat Live Demo »</strong></a>
    ·
    <a href="https://github.com/bajiff/baji-personal-app/issues">Laporkan Bug</a>
  </p>
</div>

<details>
  <summary><strong>Table of Contents</strong></summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#features">Features</a></li>
    <li><a href="#limitations">Limitations</a></li>
    <li><a href="#contributing">Contributing</a></li>
  </ol>
</details>

<hr>

<h2 id="about-the-project">About The Project</h2>

![My-App](src/assets/demo.png)

Proyek ini adalah <i>Final Submission</i> (Tugas Akhir) untuk kelas <b>Belajar Membuat Aplikasi Web dengan React</b> di Dicoding. Proyek ini merupakan pengembangan lanjutan (V2) yang berfokus pada implementasi arsitektur Single Page Application (SPA), pemanfaatan Hooks & Custom Hooks, pengelolaan state global dengan React Context, serta integrasi data menggunakan RESTful API.

<h3 id="built-with">Built With</h3>

* ![Javascript](https://img.shields.io/badge/Javascript-fff?style=for-the-badge&logo=Javascript)
* ![React](https://img.shields.io/badge/React-fff?style=for-the-badge&logo=React)
* ![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
* ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

<p align="right">(<a href="#top">back to top</a>)</p>


<h2 id="getting-started">Getting Started</h2>

Berikut adalah instruksi untuk melakukan <i>setup</i> proyek ini di <i>local environment</i> Anda agar dapat berjalan dengan baik.

<h3 id="prerequisites">Prerequisites</h3>
Pastikan Anda sudah menginstal npm di perangkat Anda.
* npm

```bash
npm install npm@latest -g
```

<h3 id="installation">Installation</h3>

Clone the repo
```bash
git clone https://github.com/bajiff/baji-personal-app.git
```

Go to project
```bash
cd baji-personal-app
```

Install NPM packages
```bash
npm install
```

Run project (Vite Development Server)
```bash
npm run dev

```
<p align="right">(<a href="#top">back to top</a>)</p>

<h2 id="features">Features</h2>

<ul>
<li><b>Authentication:</b> Registrasi dan Login pengguna untuk memproteksi akses catatan (Protected Routes).</li>
<li><b>RESTful API Integration:</b> Menyimpan dan mengelola data catatan secara <i>online</i> dan persisten.</li>
<li><b>Create & Read:</b> Menambahkan catatan baru, menampilkan daftar catatan aktif, dan melihat detail spesifik dari setiap catatan.</li>
<li><b>Delete & Archive:</b> Menghapus catatan secara permanen dari server atau memindahkannya ke dalam status arsip.</li>
<li><b>Theme Toggling:</b> Mengubah tema antarmuka (Light/Dark Mode) menggunakan React Context, dengan preferensi yang tersimpan persisten di Local Storage.</li>
<li><b>Custom Hooks:</b> Pemisahan logika form input untuk menjaga kebersihan dan modularitas kode (Clean Code).</li>
</ul>

<p align="right">(<a href="#top">back to top</a>)</p>

<h2 id="limitations">Limitations (Kekurangan Aplikasi)</h2>

Sebagai sebuah aplikasi yang dibangun untuk memenuhi kriteria <i>submission</i> kelas, terdapat beberapa keterbatasan pada sistem ini, antara lain:

<ul>
<li><b>Tidak Ada Fitur Edit Catatan:</b> Aplikasi ini tidak memiliki fitur untuk mengubah teks atau judul catatan yang sudah dibuat. Hal ini dikarenakan <i>RESTful API</i> yang disediakan tidak memiliki <i>endpoint</i> <code>PUT</code> atau <code>PATCH</code> untuk memperbarui isi catatan.</li>
<li><b>Ketergantungan Penuh pada Server (No Offline Support):</b> Aplikasi ini belum mengimplementasikan <i>Service Worker</i> (PWA). Karena data bergantung penuh pada API eksternal, aplikasi tidak dapat memuat atau menyimpan catatan saat perangkat tidak memiliki koneksi internet.</li>
<li><b>Notifikasi Error Sederhana:</b> Penanganan <i>error</i> (seperti gagal login atau salah <i>password</i>) masih menggunakan fungsi <code>alert()</code> bawaan <i>browser</i>, belum menggunakan UI State <i>Alert</i> modern.</li>
<li><b>Pemuatan Data Sekaligus:</b> Sistem belum menerapkan mekanisme <i>Pagination</i> atau <i>Infinite Scroll</i>. Seluruh data catatan akan dimuat secara bersamaan, yang berpotensi menurunkan performa <i>loading</i> jika jumlah catatan sudah sangat banyak.</li>

<li><b>Belum Menerapkan Arsip, Search, UnArsip:</b> Sistem belum menerapkan mekanisme <i>Ya tau sendirilah</i>. Masih jauh dari kata sempurna.</li>
</ul>

<p align="right">(<a href="#top">back to top</a>)</p>

<h2 id="contributing">Contributing</h2>

Kontribusi adalah hal yang membuat komunitas <i>open source</i> menjadi tempat yang luar biasa untuk belajar, menginspirasi, dan berkreasi. Setiap kontribusi yang Anda berikan akan <b>sangat dihargai</b>.

Jika Anda memiliki saran yang dapat membuat aplikasi ini menjadi lebih baik, silakan <i>fork repo</i> ini dan buat <i>pull request</i>. Anda juga bisa membuka <i>issue</i> dengan tag "enhancement".
Jangan lupa berikan bintang (Star) pada proyek ini! Terima kasih!

<ol>
<li>Fork the Project</li>
<li>Create your Feature Branch (<code>git checkout -b feature/AmazingFeature</code>)</li>
<li>Commit your Changes (<code>git commit -m 'Add some AmazingFeature'</code>)</li>
<li>Push to the Branch (<code>git push origin feature/AmazingFeature</code>)</li>
<li>Open a Pull Request</li>
</ol>

<p align="right">(<a href="#top">back to top</a>)</p>