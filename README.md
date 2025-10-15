Run `node script.ts` and see that `diff` and `remove` classes were not applied when theme is set to `rose-pine`.

```txt
<pre class="shiki rose-pine" style="background-color:#191724;color:#e0def4" tabindex="0"><code><span class="line"><span style="color:#31748F">const</span><span style="color:#E0DEF4;font-style:italic"> a</span><span style="color:#31748F"> =</span><span style="color:#EBBCBA"> 1</span><span style="color:#908CAA;font-style:italic"> //</span><span style="color:#6E6A86;font-style:italic"> [!code --]</span></span></code></pre>
```

Then switch to `dracula` theme and see that diff transformer was applied:

```txt
<pre class="shiki dracula has-diff" style="background-color:#282A36;color:#F8F8F2" tabindex="0"><code><span class="line diff remove"><span style="color:#FF79C6">const</span><span style="color:#F8F8F2"> a </span><span style="color:#FF79C6">=</span><span style="color:#BD93F9"> 1</span></span></code></pre>
```
