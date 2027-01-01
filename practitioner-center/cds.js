/* Chart Design Station (cds) v1.7 | Adventures In Astrology | ES5. Mount with <div id="cds-mount"></div> or window.CDS_MOUNT(el, {clients, brand, current}). */
/* Chiron table: geocentric apparent longitude, 5-day steps, 1920-2080, from Swiss Ephemeris seas_18 */
(function(r){var A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',s='hChZhviDiYiqi9jNjdjrj3kDkMkVkbkgkkkmkmklkikekZkSkJj/j1jnjbjMi7iriZiHhzhehKg1gggKf0fefKe0egeNd7dpdZdLc/c0crckcgcececgclcsc1dBdPdddueBeVepe/fVfsgEgagxhIhfhziJidiujBjRjhjuj6kFkOkWkckikkklkmklkhkdkXkQkHj9jxjljXjJi4iniViChuhbhFgwgbgFfvfafEewebeJd2dldWdHc7cxcpcjcecdcecgcmcuc3dEdRdhdzeFeZevfEfbfygJghg3hOhkh5iOiii0jFjWjkjxj+kIkRkYkekjklknkmkkkhkdkWkOkGj7jvjjjVjFi1ijiSh+hrhWhBgsgWgAfrfUfAereXeEdxdhdSdEc4cucmcgcdcccdchcmcvc6dGdUdkd3eKeeezfKfhf4gPgng9hUhqh/iUini5jLjajpj2kBkLkUkbkhklknkoknklkikckWkOkFj6jujhjTjDiyihiPh7hnhSg+gngSf8fmfQe7emeSd/dtdddNdAc1cqckcecbcacdcgcncwc7dIdXdod6eOeje5fPfnf9gWgshEhahxiFiaiti/jQjfjuj6kGkQkXkfkkknkqkqkpknkjkdkXkOkFj5jujgjRjCiwifiMh5hkhPg6gkgOf4fhfMe3eheOd6dpdYdJc8cxcncgcbcZcZcbcgcncxc8dKdZdrd+eSeoe9fVfsgEgbgzhKhhh3iMigizjFjWjljzkAkKkVkckjkokqktktkskqkkkfkYkQkGj6jujfjSjAiwieiKh3hihMg3ghgKf0fefIeyedeJd2dkdUdEc4csckcdcYcWcXcacfcncwc9dMdcdteBeWesfDfafxgKghg5hRhoh9iSini6jLjcjrj6kFkQkakhkokskwkwkykvkskokikbkRkIj7jvjhjSjBiwidiJh2hghLg1gegIfwfafEeueZeFdxdfdPdBczcocfcZcVcUcUcYcdcmcxc9dNdddweEeaewfGfff3gQgnhAhXhuiEiZiujAjTjjjyj/kMkWkgknkukxk1k2k2k0kxkrkmkekVkKj/jxjjjTjCixidiKh1hghKgzgdgFfufYfAereUeBdtdbdKc7cvcjcbcVcRcQcRcVccckcwc9dNdfdyeGedezfLfkf8gVgthGheh0iLigi1jIjZjqj5kHkTkdknktk0k4k7k8k8k5k3kxkrkikZkPkCj1jmjWjFizifiMh2hghKgygcgEfsfVe+eneSd8dodXdFc3cqcecWcQcNcMcNcScZcicuc9dMdfdzeIefe3fOfogBgagzhMhkh7iSioi7jPjhjykBkOkbklkuk1k8k/lClDlDlBk8k4kxkpkfkUkIj6jqjbjJi2ijiOh4hihLgzgcgEfrfUe7eleOd5dkdSdBcxclcZcRcLcIcGcJcOcWcfcrc7dLdfdzeJehe4fSfsgFgfg4hRhriCiYivjDjXjpj6kJkXkjkuk2k+lElIlLlLlLlJlFlAk5kwknkckOkBjxjhjPi7ioiSh8hlhOg2gdgEfsfTe6ejeMd1dhdOc8ctcfcTcMcFcCcBcEcIcRcbcoc4dJdddyeKehe6fUfugJgjg9hXhwiJifi3jKjfjykCkSkgksk3lBlHlOlSlVlVlVlTlPlKlCk7kwklkXkKj6jpjWjDiuiZiChrhSg5ghgHftfUe6eieKd0dedKc3cocacOcFb+b8b6b+cDcKcWcjc0dGdadweIege7fVfwgLgnhBhch2iOini9jTjoj6kLkckqk2lClLlTlZldlglilglflblWlOlGk9kwkjkVkFj0jgjNi4iiiKhyhag/gmgMfwfXe8ejeKdydcdHc0cjcUcIb+b4b0b0b1b7cEcPcdcudAdWdseFefe5fVfxgNgphFhgh6iVitjEjbjwkDkWklk1lClNlXlflmlrltlvlvltlplklelUlLk/kykjkTkBjvjajEiuiWh9hjhJgugTf3fcfAemeMdydcdFcwcfcPcCb4bwbsbrbtbyb7cGcVcmc5dPdneAeae3fTfwgNgqhGhkh+iaizjLjjj5kMkgkwlAlPlalklul0l6l9l/l/l+l6l2lulnlclRlEk1klkTj/jsjVi9imiLhyhWg6gegBfkfIereQd2dcdFcwcccKb8bxbpbjbhbjbobwb8cKcbcwdGded5eUewfPfsgMgphHhkiCidi4jSjqkBkWkqk8lMlclol0l9mFmLmPmRmTmRmPmKmEl8lylnlalLk7kpkWkBjqjTi6igiEhohLgugQfxfTe1eZd8dhdIcwcacIb4bqbhbabXbXbcbjbvb8cPcjc5dTdteKeofHfmgGgmhFhkiCifi8jXjwkJkfk0lIlZlql3mEmPmXmfmjmnmompmmmjmdmVmNmCl1lnlWlFkykdkGjujUi6ieiBhihEglgEflfGemeHdrdOc1cdcIb0bmbabRbMbLbNbVbfbsb+cRcpdDded8ebe6fcf9geg/hgh/ifi9jaj1kOkok+lTlml4mHmWmimrm0m6nAnCnCnCnAm6m1msmimWmIl5lolUlAkpkRj3jcjAihiDhihCggf/fde8ebd6dcdAckcMb3bjbVbJbCa/a+bEbMbYbqb8cUctdJdoeIepfLfugRg0hWh5iai6jZj2kTktlFldlzmGmXmnm2nBnLnUnanenhningndnYnRnIm+mxmimRmAlrlVk9kkkIjsjNitiMhqhHgkgAfce4eVd0dTc1cYb+bobVbFa6azawaya4bCbQbib5cSctdMdtePe0fXf8ghhGhriPiwjTjykSkulLljl8mRmmm5nInXnjnun3n9oBoFoEoFoBn7n1nrngnUnEmzmgmLl0lblBkjkFjljEigh8hXgxgLfle+eZd1dRcxcSb3bebJa5asalahajapa1bEbYbvcKcodJdseQe2fcgFgrhSh4iejEjmkIkolHlll/mZmwnFnYnrn5oHoTobokoposouotoqomogoWoLn/nvnfnLm2memElqlLkskKjnjCidh1hMgkf7fSepeCdbc3cWb3bcbDaxaiaYaTaUaZakazbHbfb6cac9dheHevfYgCgrhVh9iljMjykWk5lZl4mWmxnKnin2oKoboqo3pDpLpSpXpZpbpZpVpQpIo+ozojoToBnsnUm6mfmBlhk/kaj0jNikh6hPgif3fLegd2dOcncFblbJayaeaRaIaGaIaQadawbHbicCckdJdyeafGfwgdhIh0iejIjwkXk9lgmCminAnbn2oNojo3pHpYplpwp5qAqFqHqJqGqDp9p1pqpepOo9oqoTn7ngnCmjmCldk2kPjki6iMhfgwgBfSeld5dOclcBbebCaoaVaGZ+Z7Z+aGaVapbBbfcAckdLd1ehfOf7gphWiEiwjbkGktlVl6mdm+ndn6oVovpEpaprp9qKqXqgqnquqxqyqwquqnqgqWqJp6popVo+oloKnrnLmomElckykHjZirh8hLgafoe5eLddcycKblbGaraVaEZ4Z1Z2Z+aLada2bTb0cZdAdreXfFf0gihSiAiujbkHkwlZmAmlnHnooGojo+pWprqAqRqhquq5rCrIrOrPrPrNrIrBq3qsqdqMp4pipLouoRnxnNmpmBlYkrj+jOifhsg7gIfXemd4dKcgb4bXa4afaLZ8Z1Z0Z3aCaSanbDbhcEcrdUeAetfcgLg6hpiYjHjykelIlvmXm6ndn9obo3pRppp+qRqiqxq9rIrQrWrZrarZrVrPrHq8quqfqMp2pfpFoooInmnCmblylHkajri8iKhZgmf0fEeUdmc6cSbtbNawaaaJZ8Z4Z4Z+aLacazbPbvcSc5djeOe7fpgYhGh0ijjPj8kllPl2mbm/ngn/odo4pRpop9qOqfqtq4rCrIrMrQrPrMrIq/q2qqqaqKp0pepFopoLnqnHmhl6lQklj3jIiahpg4gIfXepd7dRcncDbhbEaraZaKaBZ/aCaLaZarbEbfcAckdJdyedfJf1gjhPh8iojUj+kmlOl0mXm5nan2oTotpEpapsp+qMqYqjqpqvqyqzqwqtqlqcqQqCpxpepIovoVn3nYm2mSlslEkajvjDiVhmg5gKfdeveEdbc0cQbvbTa7anaYaPaKaMaSadaubCbcb4cac8dheKeyfdgIgyheiIiyjckCkplPlxmTmznQnroGodoypFpWpkpxp7qCqIqKqLqJqEp+p0pppapLo3ohoJnwnSm1mUlwlMkmj+jViqh/hUgof8fSeneAdYc1cUb1babEayalacaXaZaeapa4bLbib9ccc8dfeEerfTf8gkhMh2idjFjqkQkylVl1mTmwnKnjn6oNohovo9pJpSpZpdpfpfpcpXpQpGo5oroaoHnynZm/mjmGlllDkgj7jViuiFhdg0gLfje7eUdvdNcscOb0bcbIa6auaoalaoaua5bJbcbycMcpdIdqeNexfXf+gkhLhxiXi7jgkCkklElhl/mZmynJndnwoAoPobokosoxo0o1ozouopofoVoHn4nmnSm8mkmJlulPkxkPjsjJikh/hagygMfnfBeed6dZc6cecEbubZbLa/a3a0a0a5bBbObfbzcJcjc/ded/ehfDfogMgwhVh5ici/jhkBkgk9lZlzmMmim2nJnZnnnzn9oEoKoMoOoMoIoCn6nwnjnUnDmxmbmElslRk0kXj4jXi2iThwhMgpgFfhe+edd8dedAclcOb4bmbYbMbFbBbBbFbNbZbnb5cPcndAded7ece9fegBgjhHhoiLirjLjqkIklk/lYlvmFmZmqm5nHnTnbnjnnnqnrnpnlnfnWnMnAmxmhmOl6lklMkykXj7jci+ieh+hcg6gZf3fWe2eWd4dbdBcocRb/btbhbXbQbNbObSbbblbzcFcYcwdKdkeBefe/ffgAgghChiiCiijAjej6kVkulGlclwmCmTmhmum4nAnGnKnNnLnKnEm/m2mrmemQl/lulZlDkrkTj5jdjAiiiEhlhGglgGfmfHepeLdwdVc9cmcTcBbzbnbfbabZbabgbnbzcCcTcnc9dWdweMeqfHfmgGglhEhkiCigi9jYj0kMkkk7lPlilymCmOmamimqmumxmymxmtmomhmXmMl/lxlflMk5kjkMj0jZi/ijiHhphLgsgPfxfTe2eZd/dldNc3cicRcDb2bsbnbjbjbmbtb2cDcRckc3dOdmeAebe4fUfzgQgvhNhqiIiji/jZjzkJkgk0lHlYlnl1mAmJmRmWmambmbmYmUmNmGl6lvlilRlBkukZkEjtjUi7ihiFhqhOgxgTf3fbe/ekeJdxdZdDcwcecPcCb4bxbubsbubyb7cGcTcjc1dKdhd4eTetfIfmgCggg8hYh2iRirjFjdj1kLkekylClRlglql0l8mCmGmHmImGmBl8l1lrlglUlEk0kjkQj7jljOi2idiDhohOgygWf7fffFeqeRd5didNc6cocZcMcDb6b2b1b1b5cBcJcWclc1dJded1eOenfBfdf4gVgwhNhoiCici2jOjkj6kOkgkxlAlNlZlilrlwl1l2l3l2lylslmldlSlGk5kpkYkFjyjejHiwiYh/hlhMgxgXf8fifIeveWd+dpdUdBcwchcVcKcDb+b8b8b/cGcPcZcoc3dKded0eLeke9fXfzgNgphDheh5iSiqjBjYjtkAkTkjkxk/lLlUlblilmlolololklflYlQlGk6ktkekOj8jqjUjAiqiSh7hihIgwgVf8fjfJexeZeDdtdZdHc2cocbcRcJcFcCcDcFcLcTcecrc7dMdfd0eLeje7fVfugKgjg+hYhxiKihi5jPjij2kIkYkmk0k+lIlPlWlZlclclblXlTlNlEk7kvkjkUkEjzjhjNi4ijiMh2hdhFgtgTf6fifKeyebeEdxdcdLc6ctcgcXcPcKcIcHcLcRcYcicvc+dPdid2eMeje7fUftgHggg7hThtiFibiyjIjcjuj/kPkdkqk1k+lFlLlPlRlRlQlNlJlCk6kwkmkYkLj7jrjYjFiyiciHhvhZhAgpgRf4fgfJexeceFdydedOc+cvclcacUcPcMcNcQcVcccnc0dCdSdld4ePeke9fUftgHgfg5hShpiBiZiujCjWjoj6kIkWkiktk2k9lClGlIlIlHlEk/k4kxknkckQkCjzjijRi+iqiWiAhqhTg9gkgNf1fefHewebeFdzdfdPdAcycncecYcScRcRcUcZcicrc3dGdWdpd8eRene/fWfvgHgfg5hRhph/iWirjAjSjkj1kDkRkcknkvk1k7k/lAlBk+k8k3kwkpkfkTkIj6jrjbjJi3ijiPh6hkhOg3gggJfyfbfEeueaeEdydgdPdBc0cpchcZcWcUcVcYcdcmcvc8dKdadseAeVerfBfZfxgJghg6hRhph/iViqi+jQjhjxkAkNkXkikqkwk1k5k5k6k4k0kwkokhkYkMkBjyjkjTjDiwiciJh0hehIgzgbgEfufXfCereXeDdxdfdPdBc1cqcjcccYcXcYcbchcpczdAdPdedxeEeYevfFfcf0gMgkg7hThqiAiViqi9jPjgjvj+kJkVkekmkrkwkzk1k0kxkvkpkikbkQkGj5jsjdjMi8ipiXiChuhYhDgtgWgAfqfTe+eoeVeBdudedOdBc1crcjcdcbcZcbceckctc3dEdTdjd1eIedezfJfgf4gPgng/hVhsiCiWiri9jPjgjuj8kIkSkbkjkokskvkwkvkskpkkkckVkLj/jzjljXjGi2ijiQh8hohTg9gogRf7flfPe6eleRd+dsdcdOc/c1crcjcfcbcbcdchcocwc7dIdXdod5eNeie3fOflf8gTgrhChZhviEiYiti+jQjgjuj8kGkRkakgkmkpkrkskrkpkkkfkYkPkFj6jtjgjQjBivieiKh2hjhNg3gigMf3fgfKe2eheOd7dqdadLc+c0cqckcfcdcccfckcqc0c/dMdbdrd/eRene8fTfqgAgYgwhGhchziHicivjAjSjhjvj7kHkQkZkfkkknkokqknklkhkakUkKkBj1jojajLi7iqiYiFhxhchIgygdgHfxfbfHexedeKd4dmdXdJc9cycqcjcgcdcechclcuc2dCdQdgdweDeXerfCfYfvgGgdg0hLhhh2iLifiyjEjTjjjwj9kHkRkYkekjklkoknklkikdkXkQkGj8jxjkjWjGi2iliSiAhshXhCgtgYgBfsfXfBeteZeGd0djdVdGc7cwcpcjcfcecfcicncwc6dFdUdkd1eHecexfHfdf1gLgjg5hQhmh7iQiji1jGjXjljzj+kIkSkYkekjklklkmkjkgkbkUkNkDj5jtjgjRjCiyigiOh6hnhSg9gogSf9fnfSe9eoeUeCdxdgdQdEc4cvcncicfcdcgcjcqcyc8dJdYdod5eNehe2fNfjf6gRgog/hVhriAiVini6jKjajoj1kBkKkTkZkfkjklklklkikekakSkKkBj1jqjcjOi+iuiciJh2hihNg5gjgNf4fifNe4ekeQd+dsdcdNdBc2csclchcececgckcrc0c/dNdbdrd+eSeme8fSfpgAgXguhEhbhxiFiaisi+jPjejrj5kDkMkVkckgkjkmklklkikekXkRkJj+j0jnjZjLi7iqiYiFhyhehJg0gfgIfzfefIezefeMd5dodYdKc9czcqcjcfcdcdchclcsc2dBdPdfdweCeXerfBfYfvgFgdg1hKhhh3iLifixjDjUjijvj8kHkQkXkekiklknknkkkikekXkRkHj9jyjljYjIi4iniViChvhahFgwgagEfvfYfEeueaeId0dkdUdGc6cvcnchcdcccdcgclctc4dEdSdhd0eHebewfHfdf0gMgkg6hRhnh8iRili3jIjZjnj0kBkKkTkbkhkkkokokpkmkjkekYkQkHj9jxjkjWjHi2iliSh/hshWhCgsgWgAfqfUe/eqeWeCdwdfdQdCc2csckcfcbcacbcfcmcuc4dGdUdld3eLefe2fMfjf6gSgphBhXhuiCiYiqi9jPjejsj5kFkPkYkekkkokrkrkrkoklkgkZkRkIj8jxjkjWjFi1ijiRh9hphUg+gpgSf9fmfQe6eleSd9dsdadMc9cycochcbcZcYcaceclcuc6dHdWdnd7eOeke6fRfogAgYgwhHheh0iJieixjDjUjkjyj/kKkUkdkjkoktkukukuksknkikbkTkJj+jyjkjWjFi1iiiQh7hnhSg8gmgPf5fjfMe2eheNd5dmdXdGc5cuckcdcYcVcVcYcdckcuc6dIdYdpd+eReoe+fWfugGgeg1hOhkh7iPili3jKjbjqj4kGkQkakikoktkxkzk0kxkwkrklkekWkLkBjzjmjXjGi1iiiQh7hmhQg6gkgNf2fffJeyedeId1didRdCc0cpcfcZcUcScScVcbcjctc5dJdZdreAeVerfDfafzgLgkg8hThriBiXiri/jRjhjxkAkLkXkgkpkuk0k2k5k4k3k1kvkqkikakPkEj2jpjZjIi3ijiQh8hmhQg5gigLf0fdfFeveZeEdwdddNc9cvckcbcUcPcOcOcScZcgcsc4dJdZdteBeXevfGfff3gRgphChahxiIieiyjGjZjpj4kHkTkekokvk2k6k+k/k/k9k6k2kvkokfkUkIj7jtjcjMi5iniSh9hnhQg6gigKfyfbfDeseVeBdrdZdIc3crcecWcOcLcJcLcOcUcecpc4dHdZdteDeZexfJfif8gVgvhIhgh4iPili6jNjgjxkBkOkckmkvk4k+lClGlGlHlFlCk9k3kukmkbkOkBjyjijQi/iqiViAhqhTg7gigLfyfZfCepeTd9dodVdCczclcZcQcJcFcEcFcKcQcacmc1dFdYdteDeaeyfMfmf/gag0hNhmh/iVisjCjVjpj5kJkXkkkwk5lAlHlMlPlQlQlOlLlGlAk3kukjkXkIj6jpjYjEiwibiGhthXg+glgMfzfafBeoeRd7dkdRc+cucgcTcKcDb/b+b/cDcMcVcicxdCdVdseBebezfNfogDgdg5hShsiEidi0jJjejwkCkTkhkuk5lDlLlSlWlalblalalWlRlKlCk5kukhkSkEjzjgjNi5ijiMh0hdhDgpgQf2fcfCeoeRd4djdNc6cpcbcNcEb9b4b2b5b9cFcOcccsc+dSdoeAeZezfNfqgEggg8hXhxiLiji7jRjmj6kLkcksk4lFlOlXldljlmlololmljlelYlQlFk7kukgkQj/jsjZjEiuiWh+hkhLgxgWf7fgfFereRd5dhdLc3clcWcHb9b2bwbvbxb1b8cHcVclc4dMdkd7eWexfMfpgFgjg+hah2iQipjCjZjukDkVknk3lElQlclklrlxl0l3l3l2lylulolflXlLk+kwkgkOj9jnjTi7ikiLhxhXg7gfgDfofLeveVd6didLc1cicRcCb3bubobmbnbsbzb+cLcccvdFdcd1eResfJfngEgig/hdh5iUivjIjgj3kMkgkxlClRlflplzl6mBmFmImJmHmGmBl7lzlqlflSlEk0kjkQj7jmjOi2iciChmhKgtgQfyfVe4ebeAdldNc1cgcOb9bxbmbgbdbdbgbnbycAcRcjc6dSdseIelfDfigAggg+hdh6iXizjOjnj+kVkqk+lOlflsl5mDmMmTmYmcmdmdmbmYmRmLmCl4lqldlNk8kpkUj+jnjOiziZh7hfhAgigDfkfFemeKdtdSc4chcNb7brbgbXbSbRbUbabkbxcBcWcrdEdfd8eae5fYf6gZg6hah6iXi1jRjskGkdk0lIlbltl8mJmVmfmomumym0m2m1mymtmnmemVmJl7lslblIk0kdkGjtjSi1iZh7hbg7gbf6fZe5eZd7dcdBcncPb7bobbbPbJbFbFbLbTbfbvcCcYcydNdqeKepfLfugPgxhTh0iUi0jSjvkKkjk9lSlol6mLmbmpmzm+nFnLnQnSnRnRnNnInBm4msmgmSmClulblFktkVj5jdi/igiAheg9gZf3fUezeQdwdQczcZcAbqbZbKbAa6a3a5bAbKbZbrcAcZc1dSdzeTe3faf9gihGhpiMitjOjtkLknlBlblxmHmbmrm8nInWnennnsnxnznznynunonhnYnMm+mwmemLl2lflGkrkPjxjSiwiOhqhHgif8fXezeOdtdKcrcPb0bfbLa8axaqapasaza/bObjb6cVcydTd1eZe9fkgJgvhWh6ifjDjkkFkklClel3mQmmm7nMndnsn4oDoLoSoWoZoZoZoVoPoIn/nznmnWnFmwmbmElqlNkxkQjwjNioiDhdg1gOfme/eXdydOcscNbvbXbCaxakadaaacakavbAbVbtcKcpdLdweVe8fkgNg1hdiFirjRj1kXk5lYl1mSmrnDnZnsn/oPocoooxo6o/pDpFpEpBo+o2ouoioWoGn2nhnMm0mZl+lfk/kcj4jTiriDhZgvgEfaeweGdfc5cWb2bZbAasacaSaNaMaRadasbBbZb1cWc5deeHevfZgDgvhZiDisjUj7khlEllmFmknAnanyoIocovo+pMpXphpopvpxpzpxpvpqpipZpMo/ouocoHnwnWm5mcl8lZkzkNjli8iPhjg2gJfbeveDdYcxcLbrbMayaeaOaEaAaBaHaUana9bYb3cac/dpeSe+fqgWhEhxicjHjxkZlAlkmImonInloAoZowpEpYpnp3qCqMqUqbqeqgqeqcqXqPqGp6prpapHoyoan/nhnDmhl9lWkukDjYiqh8hLgcfse9eOdic3cPbsbLawaZaIZ8Z4Z4Z+aKaca0bQbvcUc6dkeQe8frgZhIh2ikjQj7kllOl0mZm7ncn6oXoxpKpfpzqGqUqiqtq2q9rCrErErBq+q2quqiqTqDpwpbpDoooLnrnJmkl+lUkpj8jNiehsg7gJfXeod4dMcgb7bXa5agaLZ9Z1ZzZ3aBaRambBbfcDcpdSd+erfagJg4hniXjEjxkblGlumUm5nan7oZo1pPpmp8qPqgqvq7rGrNrUrYrYrYrUrOrGq8qvqeqMp4pgpHoqoKnpnFmel2lKkdjvi/iOhcgpf4fGeWdnc7cSbtbMawaYaGZ7Z1Z1Z8aHaaawbNbtcSc4dieOe8fqgZhJh3imjTj/kqlTl6mhnEnloFoio+pYptqDqVqlq0q/rIrQrVrXrXrVrQrJrAqzqlqTqApppRo1oXn2nTmumGlckxkCjVikhzhCgPfgeveBdVcrcEbibDaraVaHZ9Z7Z9aFaTama/bbb8cgdGdwecfIf1gjhRh/isjYkDkslUl6mfnBnhoAoco3pOpkp4qJqYqlqvq3q9rBrBrBq8q2qtqiqUqEpxpbpDoqoMnsnLmnmBlZkukDjWinh5hJgZfre8ePdkc8cVbzbVa7amaVaKaFaFaLaVala6bTbwcRc0daeDetfZgEgvhciIiyjdkFkslTl2mZm6nXn1oOooo9pRpipyp/qKqSqYqcqdqdqYqTqKp/pxpipQo6ojoKnunPmumMlnlBkZjvjDiYhrg/gRfle5ePdndAccb8bgbGazaiaYaRaRaWaeata/bWbwcPcvdTd4egfJfygbhFhviYjBjnkOkylVl3mXm0nQnpoBoXoqo7pKpWphpppupxpypxptpmpepSpEo1ojoNn2ndnBmkmEljk+kaj0jLijh5hPglf7fSepeCddc6cab8bjbMa6atakafafakaua7bMbjb7cZc3dZd8eifHfvgXg9hliMizjYj7kfk/lgl9mamznMnin2oJoXomowo6pApEpHpGpDo+o3otohoToCnvnanCmpmNlwlRkwkOjpjFifh4hRgpgCfbe2eQdtdLctcQb3bgbObAa1avatava1bBbPbhb3cQcrdLdqeMewfUf5gfhDhpiOiyjUj3kWk2lTlwmJmgm3nLndntn7oFoQoWobododoboXoQoHn8nunfnNm5mjmLlxlVk4kaj5jXi0iRhthJgjf+fae3eUdzdTc2cccDbvbcbPbEa9a7a8bBbLbXbob7cScrdHdleFemfHfrgOgyhUh4iai7jcj7kZk1lQlqmAmWmpm7nKnXninrnyn2n5n4n3nynrninYnLm7mqmXmClrlSk4kcj+jgjAieh+hbg5gWf0fRexeQdydVc5cgcKb3bnbabQbKbIbJbPbXbjbycFcbcydMdpeGemfGfngJgqhMhtiOitjNjqkHkik7lTlpl+mQmgmum7nFnNnTnXnYnYnVnRnKnAm1mpmZmJl1lhlKkykZj+jhjEimiGhnhGglgFflfFeleIdsdRc4chcNb8btbibabVbUbWbcblbwcBcScmc/dXdzePesfMfsgLgshLhriLiojGjhj9kXkulFlZlsl9mNmZmkmtm0m5m8m9m7m3mymrmhmWmIl5lnlVlBkqkSj5jgjEiniKhshNgvgQfxfTe1eYd9djdKczcfcOb+bxbpbibfbfbjbpb0cAcPcic3dNdmeBece5fXf2gUgzhRhwiMiqjFjgj5kRknk8lPlhlvl9mJmSmamfmjmkmkmhmdmXmNmEl4lplalIk1khkLjzjajBimiKhuhRg0gWf5fcfAekeJdvdYdCctcccMb/b1bubqbobrbvb4cDcQcgc0dIdfd4eSetfJfngDghg/hch4iUivjJjjj5kQklk3lIlZlllyl7mDmKmNmPmQmNmKmEl9lzlolblMk8kqkXkCjrjVi8iiiIhthSg2gaf+fhfHeseSd5didMc5cncXcKcAb4bzbybyb2b9cGcTciczdGdcdzeMelfBfcf4gVgxhNhpiEifi4jQjoj9kSkkk2lFlSlelplwl3l6l+l+l8l5l0ltlklalNlAkvkgkMj5jkjNi2ieiFhrhQg1gbgAflfLexeXeBdpdVdBcvcgcUcIcBb8b5b5b9cCcLcXckc1dGdbdxeIeie7fVfxgMgohDheh4iSisjDjZjvkDkVkmk2lClPlYlhlnlrlulultlqlmlflXlMlBk0klkUkDjwjbjHiviZh/hohOg0gagAfmfNe0ebeFdudbdHc2cncbcQcIcCcAcAcCcJcQcacoc3dIdcdxeIefe4fSfsgHghg8hXhwiJiii5jOjkj4kJkakok3lBlLlUlZlelglilgldlZlSlLlAk2kpkakLj5jnjUi+ipiTh7hjhKgxgYf/fmfOe1edeIdydedLc7ctcgcWcOcIcGcGcIcNcVcfcrc6dLdedyeIege3fQfqgEgeg4hRhqiDibiyjHjbjukBkQkfkrk3lBlIlOlTlVlWlUlSlOlHlAk2krkekRkBjxjejMi3ijiMh1hehGgugVf9fkfNe1eeeJd0dgdPc/cwckcacTcOcLcKcNcScacjcvc+dPdgd1eJehe4fQfqgCgcg2hOhnh/iWisjCjVjoj5kJkXkjkvk3k/lFlJlMlMlLlHlEk9k2ktkhkVkIj4jpjWjEiwibiGhwhYhCgpgSf6fifLe0eeeJd0didQdBczcocdcXcRcPcPcScWcecoczdCdSdkd3eNeje6fRfqgDgcg1hOhlh8iUipi9jRjjj0kDkRkdkokwk4k9lBlDlDlDk/k7k1kskkkZkNj/jwjgjPi8ipiVh/hqhTg9glgNf3fffIezeceId0didSdCc0cqcgcacVcScTcVcbcicsc3dGdWdod7eQele9fUftgEgdg1hOhlh8iSini8jOjgjwj/kMkYkikrkxk3k6k8k9k7k3kzktklkckRkFj3jpjZjHi1ijiOh5hkhNg3gggKfyfcfFeweaeHdzdhdRdDc2crcicccXcWcWcZcecmcwc8dKdadsd/eUeqfAfXfvgHggg3hPhlh9iSini6jNjejuj8kJkUkekmktkxk1k2k2k1kxkskmkekVkKj+jwjhjSjBiuiciHhzhehIgygbgEfufYfCeteYeEdydgdRdCc2cscjcecacXcZcdcicpc0dAdPdfdweEeXeufEfbfzgLgig6hRhoh+iTini6jNjdjtj6kHkRkbkjkpktkwkykxkvkrkmkgkYkPkDj3jqjbjLi6ioiViChthYhCgsgWgAfqfUe9eqeVeCdvdfdPdCc2csckcecccacccfclctc4dEdTdjd1eIedeyfJfff3gPgmg9hUhriAiVipi7jNjejsj5kGkQkZkgkmkqksktktkrkmkikakSkJj+jxjkjVjFi0iiiPh7hnhTg8gogQf7flfQe6eleSd+dudcdOdBc1csckcgcccccdcicpcxc7dIdYdnd6eNeie3fOfkf8gTgqhBhYhuiDiYiri9jPjejsj6kFkPkYkfkjkokpkrkpkmkjkdkWkNkEj4jsjfjPjAiuiciKh1hihNg3ghgMf2fhfKe2eieOd7dqdadMc/c1crckcgcdcecgckcrc0c/dNdbdsd/eSene8fTfpgBgYgvhGhchyiHibiui/jRjgjuj6kGkPkXkdkjkmknkokmkkkfkZkSkKj/j0jnjZjLi6ipiXiEhwhdhHgygcgHfxfbfHexeeeKd4dndXdKc9czcqckcgcececicmcuc3dDdQdgdxeDeXesfCfYfvgGgdg1hKhhh3iLieiyjCjUjijvj8kHkQkXkdkiklkmkmkkkhkdkWkPkGj7jwjjjVjGi2ikiSh/hrhXhCgtgYgBftfWfCeteZeGd0dkdUdHc7cxcpcjcgcecfcjcocwc7dGdUdkd1eJecexfIfdf1gMgig6hQhmh7iQiji1jGjXjljyj+kIkRkYkekikkklklkjkgkakUkMkDj5jsjgjRjBiyigiNh7hmhTg9gogTf8fnfSe9epeUeCdxdgdRdEc4cvcncicgcecfckcqcyc9dJdYdod6eNeie2fNfkf6gSgog/hWhriBiUioi6jKjajpj1kAkLkSkakfkiklkmkkkikfkZkSkKkBj2jpjdjOi+iuiciJh3hihOg4gkgNf4fjfNe4ekeQd+dsdcdNdBc2csclchcececgckcrc1c/dMdcdsd+eSeme8fTfpgAgYguhFhbhyiGiZiti+jPjfjsj5kDkNkVkckhkkklkmklkikfkYkRkJj/j0jojajLi7iriZiGhyhehKg0gfgJfzfefJezefeMd5dodYdKc9cycqcjcfcdcdcfclcsc2dBdPdfdweCeWesfBfYfvgHgdg0hMhhh3iMifiyjEjUjjjwj9kHkRkYkekjkmknkokmkikfkYkRkJj+jyjnjYjJi5ioiWiDhvhbhGgwgbgFfvfZfDeveaeHd1djdUdGc5cvcncgcdcbcccfckctc3dDdSdhdzeHebewfHfdf1gMgjg7hShnh9iSimi3jJjajoj1kBkMkUkckhkmkpkqkpkokkkgkZkRkJj+jyjmjXjIi3imiUiAhthXhDgtgXgAfrfVe/eqeVeDdwdedQdBc1crcjcecacZcaceclctc4dEdUdkd2eLeee1fMfjf7gSgphBhYhuiEiYiri+jQjfjtj7kGkQkakgklkqksktkskqknkhkbkTkJj/jzjljXjIi2iliSh/hqhWg/gqgTf9fnfRe6emeRd+drdadKc9cxcncfcacXcXcYcdcjctc4dGdWdmd5eOeje6fQfogBgYgwhHheh1iKifiyjEjWjlj0kAkMkWkeklkrkukwkxkwkukpklkdkVkMkAj1jmjYjHi3iliRh9hphUg9gogQf6fjfNe3eheMd5dndVdGc4cscicccWcUcTcWcbcictc3dHdWdpd8eReme+fVfugGgdg2hOhlh7iRimi5jLjcjtj6kHkSkckkkrkwkzk2k2k1kxkukokikYkPkDj2jpjajJi3imiRh+hohTg8glgPf3fhfJezedeId1dhdRdAczcocecXcScPcQcUcYcgcrc4dGdYdpd+eUeqfCfZfzgLgjg9hUhriCiYitjAjSjkjzkCkOkZkjkrkxk3k6k7k8k7k3k0ktkmkdkTkHj6jsjdjMi6iniTh/hphSg8glgNf1fefHeweaeEdwdddMc7cucjcZcRcOcLcMcQcVcecpc2dGdXdreAeVetfFfef3gQgphChahziJifi0jHjbjrj7kJkWkhkrkyk5k+lClDlDlBk/k6kzktkjkYkNkAjxjhjQi+iqiWiBhrhUg9glgNf0fdfFeteXeAdtdYdHc3cpcdcTcNcIcHcHcLcScacnc0dEdXdqeBeXevfIfhf7gUgvhIhgh5iQimi8jPjij0kDkRkfkqkzk7lClHlKlLlMlKlHlCk8k0krkgkUkHj3jojWjDiwiaiFhvhXg/gngOf1fcfEeseUd+dpdVdCcyckcXcOcHcDcAcCcGcNcXcicxdCdVdqeAeXewfKfkf+gZgzhNhnh/iXitjDjYjqj9kMkakokzk+lFlLlRlUlWlWlUlQlNlGk+k0kqkdkQkAjwjejLi3iiiLh0hchDgrgRf3fefEereUd8dmdRc/ctcfcScHcBb8b6b8cAcHcRcdctc/dRdnd/eXewfLflgBgcg3hShsiFidi1jLjgjzkFkWklkyk9lIlRlXlclglhlilgldlZlRlLlAk2kpkbkMj7jpjVjBiriUh8hkhKgwgWf7fhfHeteUd7dldPc7cpcZcNcBb6b1bzb1b4cAcKcXcnc5dNdjd7eVevfKfmgCgeg6hWhxiKiki8jSjoj9kPkfkwk9lJlUldlklplulvlwlulslnlhlZlPlEk4kqkakKj2jjjOi3ihiHhuhUg5gfgCfnfLexeWd9dkdOc5cmcVcHb7bybubrbsbvb3cCcPcfcxdGddd2eQesfHflgBgfg8hZh0iPipjDjajwkGkYkrk7lJlWlilqlzl5l8mAmAl/l9l4lzlqlilXlKk8kskbkJj1jejIiwiXh9hihGgqgNfxfUe3ebeBdndOc4ckcRcCb1bsblbibhbmbtb2cEcUcoc9dUdueJelfDfhf/gdg7hah2iTiujIjgj5kOkjk2lGlXlklwl6mDmJmPmSmTmTmRmNmImBl3ltlhlSlEkxkfkLj1jejFisiQh1hYg7gdf+fgfDeleIdsdTc5ckcQb+bvblbcbYbXbabfbqb3cHcacwdIdid/ebe7fZf5gZg5hXh3iUiwjNjnj/kXkslBlTlklzmAmLmWmcmjmnmpmqmpmmmgmbmSmIl8lulflOk8knkRj6jgjHiriPhwhSgzgTfzfTe0eVd4dbc/cncRb8btbebUbObLbMbSbZbmb2cJcgc3dSdweNeufOfvgQgyhShziTixjOjqkFkek2lLlflymCmRmempmym5m/nCnFnEnCm/m5mxmomdmRmBlxlflKk1kdkFjpjOiwiShxhSgwgOftfLepeKdpdMcxcXb/bsbbbObEbAa9bBbIbTbhb0cJchc9dbd5ebe8ffgCgmhIhqiMitjNjqkHkjk8lVlql/mRmimxm+nInSnZneninknjngndnWnPnEm5mrmbmKl3lhlKkxkXj6jci+ich7hZg1gRftfJemeDdidCclcKbybdbLa/a1axawa0a8bJbabucFchc+deeAejfHfsgQg3hbh+ijjEjlkFkik/lalymKmemynDnSnfnsn0n9oBoGoHoHoFoAn7nynoncnOm+mrmXmClplPkzkVj3jViyiPhqhEgef4fRereGdidAcgcDbobTbAaxanahaialaua8bNbkb9cZc5dbd/ekfLfygZhBhniOiyjXj5kbk6lYl0mPmmm9nSnkn1oDoPoaoiopotowowovorolodoUoIn5nqnXnDmsmUl5lck9kcj7jWixiJhig5gQfme+eVdudJcmcFbobOa5aoacaUaSaVadara8bSbscKcrdPd0ebfFftgYhAhqiTi6jhkFkplLlrmJmmm/nYnuoDoVolo0o/pJpSpXpbpdpcpapWpPpGo7ouofoMn5njnKmvmTlzlTkukKjji6iRhlg6gNfie2eLdic6cWb0bWa8anaXaLaFaFaKaWala6bTbxcRc3dceGevfbgGgzheiKizjdkFkrlPlzmSmznPnroDoZovpCpSpgptp2p/qGqIqLqKqIqDp7pzpnpZpJo2oioKnwnUm2mVlylNklj8jSikh4hIgbfre9eQdjc6cTbwbQa0adaMaBZ7Z6aAaMada0bObtcQc2dfeKe2fjgRg/hsiajFjwkZlClnmMmunOnsoJojo6pQpkp2qFqSqdqmqtqxq0qzqxqtqnqdqSqEp0phpNo0oan9nfm8mZlylKkfjzjFiVhlg0gDfTejd1dIceb5bWa4afaLZ9Z2Z0Z4aCaSaobDbhcDcqdUd/esfagJg5hniWjDjvkalElsmRm2nWn3oVowpKphp1qJqaqoq1q+rGrMrQrQrPrMrGq+qzqmqWqEpwpYo+oioCnim9mXlulDkXjoi4iHhVgjfyfAeQdhc2cNbobIaraUaDZ4ZzZ1Z7aHabazbQbwcVc9doeUfCfxgfhQh/itjakGkwlamCmmnKnroLoopDpbpyqHqZqpq3rCrLrSrXrarZrXrSrLrBq2qmqVqCprpSo3oYn3nVmvmHldkwkEjUijhyhAgOfcetd9dRcmcAbda+alaRaCZ5Z3Z7aDaRana/bdb/cjdMd2eifQf+gshbiJi3jjkNk4lgmGmrnMnuoMoopDpZpwqEqUqkqwq7rCrJrMrOrLrIrBq5qvqgqPp9popPo2oXn5nWmzmMljk4kMjfiwh/hQgefve/eSdlc7cUbxbTa3ahaRaFaAaBaFaRaha3bRbvcRc1dceHexfdgKg3hjiRi8jmkQk4lemDmmnGnloDodo2pLpgpyqCqPqaqjqpqtqvquqrqlqdqSqGp2pjpPo3ofoCnjnDmgl7lVkrkAjVioh7hNgefwfDeYdudFcgb+bgbGawafaTaMaLaQaXama4bPbrcJcrdPd1effHfygchIhyidjFjukUk6lfmAmhm/nbn3oOolo4pLpapnpyp7qBqFqGqGqCp9p0pqpcpOo7onoQn3ncm+mel8lZkzkNjki6iPhlg5gOfje4eQdpdEchcCbmbOa6arafaaaYadakaybCbZbxcOcudPdzeafAfpgQg6hiiKiyjXj9khlDlkmDmhm7nVnsoCoUolo0pApKpSpXpapapapVpOpGo6otodoKn2nfnGmrmOlvlNkrkHjii7iThrhDgafxfKejd9dac5cab/blbRbAa0arananasa2bDbVbpcCcdc8dcd+eifIftgUg5hgiGirjQjykUk0lTlxmLmlm8nSnmn2oFoSodomorovowowosonofoVoIn6npnWnAmqmPl1lYk5kZj2jUiwiLhlhAgZfzfPeqeHdldFcpcOb2bibRbEa8a1a1a4bAbKbabrcBcac2dTdyeUe2fZf+gihGhriNixjSjzkSkwlNlnmAmXmsm+nQnfnsn1n/oEoIoKoIoGoBn6nwnjnWnGm0mfmKlxlXk8kfkAjhi/idh7hXg0gQftfKeoeIdodKcwcWcBbtbdbSbIbEbCbFbLbWbjb0cIcfc4dUdyeQexfTf0gXg5hch9iei/jej8kZkzlOlll7mPmimxm/nMnWndnjnmnnnmnjnenWnNnBmzmkmRl+lplRk4kekCjljGiniHhmhEgjgCfgfAegeCdldKcxcZcGb0bnbbbTbQbPbSbZbibwcAcTcqdBdcd3eWe1fUf1gVg2hXh3iWi1jTjvkKklk8lSlol6mLmamomxm7nCnHnInKnHnEm+m2msmgmSmClxldlIkxkZj/jkjHiriMhuhPgugPfwfReyeVd5dddGcucacHb4btbjbdbabbbfbmbxb+cPchc3dPdpeDege+fdf7gbg6hZh4iWizjOjqkDkckylHlalrl7mImUmemlmqmvmvmvmsmnmhmYmOmBlyljlRk9kokRj5jhjGiqiOhxhTg2gXf6fce+ejeHdtdVc+cpcYcIb6bxbpbmbkbnbsb0cAcOcfcydHdfd5eTevfMfpgHgmhDhhh+iai2jQjqkBkYkslAlRlhlvl7mFmMmTmXmZmZmXmUmNmGl8lxlklUlEkykekJjyjbjBioiNhxhVg5gcgAfjfHeseRd4dhdKc2ckcUcHb8b0bwbtbubzb5cDcQcfcwdFdadyeLemfBfdf5gXgzhQhtiIiii9jVjtkDkYkqk8lMlalmlwl4l+mDmGmGmEmCl8l2lslilVlIk4kmkUkAjqjUi8ikiKhvhUg6gegDfnfMeyeYeAdpdUc/cucecRcFb+b4b2b1b5b/cHcUchcxdEdYdveGege6fVfwgNgohEhfh6iViujGjdjykIkakrk6lJlUlflnltlyl0l2l1lyltlmlelUlJk7kskckKj2jjjMi2ieiFhthSg4gegDfqfPe1edeFdwdadGc1cmcYcOcGb/b9b8b/cFcMcXckczdFdZdueEede2fQfrgFghg7hXhwiKiji6jSjmj6kMkektk6lGlQlZlfljlnlnlmlklglZlRlIk8kwkhkSkAjujZjGiviYiAhohPg2gdgCfpfRe3egeJdydfdMc6cscfcTcMcGcDcDcEcKcRcccnc3dGdbdueFece0fNfogCgcg2hQhqiDiaiyjIjdjwkCkTkikuk7lElNlTlXlalblblYlTlNlGk8kyklkXkIj3jljSi9ioiSh7hjhLgzgZgBfpfPe4eheKd2dhdQc+cwckcZcRcLcIcIcKcPcWcfcsc6dKdddweGede0fNfmgAgZg0hMhmh9iVisjCjWjoj6kLkZklkyk6lDlJlNlPlRlQlNlJlDk7kykokbkOj/jujcjKi2iiiLh1hehHgugXf+fmfOe3eheLd2dkdRdCczcncdcVcQcNcMcPcTcbckcwc9dOdgdzeJeee2fOfnf/gZgyhLhjh7iRioi9jRjjj0kEkSkfkpkzk7lAlElHlIlGlElAk6kykpkfkSkFj2jmjVjCiviaiFhvhZhBgqgTf7fjfNe1egeKd3dkdTdDc1cqcgcZcTcRcRcScYcfcoc0dCdSdkd2eMehe5fQfogBgZgyhLhih5iQimi6jNjgjvkAkNkZkjktk0k5k9k/lAk/k8k3kykqkgkXkKj9jujejOi7iniUh/hphTg8gmgOf3fgfKezeeeKd1dkdTdFc2cscicbcXcUcUcXcbcjctc4dHdWdnd7ePele8fTfrgDgbgzhMhih6iPili4jMjdjtj8kJkUkfkokuk0k3k5k5k4k1kwkrkikakOkDj1jnjYjGi0ihiNh5hjhNg3ghgJfzfdfGeweceId1djdSdEc4ctcjcecYcXcYcacfcncxc9dKdbdsd/eTepfAfWfugGgfg1hOhkh6iQili4jLjbjsj6kGkSkbkkkqkvkyk0kzkzkvkqkkkbkTkIj8jvjgjQjAitibiHhyhehIgxgcgFfufZfCeueZeFdzdhdSdEc4csclcfcbcZcacdcjcrc1dBdOdgdweEeYetfEfbfygKghg5hQhnh8iSimi5jKjcjrj4kFkQkZkgknkrkukwkvktkqkkkfkWkNkCj1jpjajKi5iniViBhshYhCgsgXgAfqfUe/eqeWeCdxdgdQdDc3ctclcgcccbcdcgcmcuc4dFdUdjd1eJedeyfJfff2gOgmg8hUhpiAiUini7jMjbjrj5kEkOkYkeklkokrkskrkpkmkgkZkRkHj9jwjjjUjEi0ihiPh7hnhSg9gngSf7flfQe6eneSd/dudedOdCc2cscmcgcdcdcecjcpcxc8dJdYdod6eNeie3fNflf7gTgqhAhYhtiDiXiqi9jNjejsj4kEkOkXkekikmkpkpkokmkikckVkMkDj4jrjejPi/iuiciJh2hihMg4ghgNf2fhfLe2eiePd8drdadMdAc1csclcgcececgclcrc0dAdNdcdsd+eTene8fTfpgBgYguhGhchxiHiaiui/jQjfjuj6kFkOkWkdkiklknknkmkjkfkZkRkJj/jzjnjZjKi6iqiXiEhwhchIgygdgHfxfcfGeyeeeLd4dndYdKc9czcrckcgcecfchcnctc4dDdQdgdxeDeXesfCfYfvgGgdg0hLhgh3iLieixjDjTjijvj7kHkPkXkdkikkkmkmkkkhkckWkPkGj8jvjjjVjGi2iliSh/hshXhDgtgXgCftfXfBeueZeGd1dkdUdHc7cwcpcjcgcecfcicocwc6dGdUdkd1eIecexfHfef0gMgjg5hQhmh7iQiji1jHjWjljyj+kIkRkYkekiklklklkkkfkbkUkMkEj4jtjgjRjDixihiOh7hnhSg+gogTf9fofSe9eoeVeCdwdgdRdDc4cvcmcicececfcjcpcyc8dJdXdod5eNehe2fNfjf7gRgohAhVhsiBiUioi6jLjajpj1kBkLkTkakfkjklkmkmkikfkakTkLkBj3jqjdjPi/iuidiKh3hjhOg5gkgOf4fjfNe4ejeRd9dsdcdMdAc1csckcgcdcdcfcjcqczc/dLdbdrd+eReme8fSfpgAgXgvhFhchxiGibiti/jPjfjtj5kFkOkVkdkhklknknklkkkfkZkSkKkAj1jpjbjMi9iriaiHhzhfhKg1gggJf0fefIe0efeLd4dodXdJc8cycocicecbccceckcrc0dAdOdedueCeWerfBfXfvgGgeg0hMhih3iNifizjFjVjjjyj9kJkSkZkgkkknkpkokokkkgkakSkKkAj0jnjajLi6ipiXiFhwhchHgxgbgFfwfZfEeuebeGd0djdTdFc4ctcmcfcbcZcbcdcjcrc2dCdQdgdyeFebevfHfdf0gMgkg7hShoh+iSimi5jLjajpj3kDkNkWkdkjkokqkskrkqkmkhkckTkKkAj1jnjZjKi5ioiWiChthZhEgugYgCfrfVe/ereVeCdvdedPdAc0cpcicccYcXcZcccjcrc2dDdSdjd1eJeee0fMfif6gTgphChYhviEiaisi/jRjgjwj8kIkSkbkjknkskukwkuktkpkkkdkWkMkBj1jojajKi5iniUiBhshXhCgrgVf+fofRe7emeRd9drdZdKc7cwcmcdcYcVcVcWcbcicqc2dEdUdld4eMeie5fQfogAgYgwhIhfh1iLigi0jGjXjnj1kDkOkZkgkoktkxkzk0kzkwktkokgkYkPkEj3jqjbjKi6ioiUiAhrhWhAgpgTf7flfOe3eieNd5dmdUdFc3crchcZcVcScRcTcZcgcqc2dEdUdnd6eQele9fUftgGgeg2hOhmh8iSini6jNjfjuj9kJkVkfknkukzk3k5k5k5k1kyksklkckTkHj7jsjejNi7ipiViBhshWg/gogRf5fifLe0efeId1didQdAcycmcccVcQcNcOcRcWcdcoc1dEdWdnd8eSeofBfZfxgKgkg8hVhsiDiZiujCjVjlj2kEkRkdkmkuk1k7k+k/lAk/k8k4kykrkhkYkMkAjxjhjQi/isiYiChthXg/gpgQf4fhfJeyebeFdxdddLc8ctchcXcQcLcJcJcNcScbcmczdDdVdod9eTerfE',v=[2543/1000],c=2543,i,x;for(i=0;i<s.length;i+=2){x=(A.indexOf(s.charAt(i))<<6)+A.indexOf(s.charAt(i+1))-2048;c+=x;v.push(((c%360000)+360000)%360000/1000);}r.CDS_CHIRON={start:2422319.5,step:5,lon:v};})(typeof window!=='undefined'?window:globalThis);

/* Astrological glyph outlines from Noto Sans Symbols (SIL Open Font License), normalized to a 100-unit box */
window.CDS_GLYPHS={"Earth":"M0 -40A40 40 0 1 1 0 40A40 40 0 1 1 0 -40ZM0 -31A31 31 0 1 0 0 31A31 31 0 1 0 0 -31ZM-4.5 -33H4.5V33H-4.5ZM-33 -4.5H33V4.5H-33Z","Aries":"M-4.2 43.8V-15.2Q-4.2 -25.3 -9.1 -30.9Q-14 -36.4 -22.8 -36.4Q-28.1 -36.4 -32.4 -33.8Q-36.6 -31.2 -39 -26.8Q-41.4 -22.4 -41.4 -16.7Q-41.4 -11.5 -39.1 -7.4Q-36.8 -3.3 -32.9 -0.9Q-29 1.5 -24.2 1.5V8.8Q-31.6 8.8 -37.5 5.5Q-43.4 2.2 -46.7 -3.5Q-50 -9.2 -50 -16.7Q-50 -24.8 -46.6 -30.9Q-43.2 -36.9 -37.1 -40.3Q-30.9 -43.8 -22.8 -43.8Q-13.9 -43.8 -8.3 -39.8Q-2.8 -35.8 0 -27.1Q2.8 -35.8 8.4 -39.8Q14 -43.8 22.8 -43.8Q30.9 -43.8 37 -40.3Q43.1 -36.9 46.6 -30.9Q50 -24.8 50 -16.7Q50 -9.2 46.7 -3.5Q43.4 2.2 37.6 5.5Q31.8 8.8 24.2 8.8V1.5Q29.1 1.5 33 -0.9Q37 -3.3 39.2 -7.4Q41.4 -11.5 41.4 -16.7Q41.4 -22.4 39 -26.9Q36.6 -31.3 32.4 -33.9Q28.3 -36.4 22.8 -36.4Q14 -36.4 9.1 -30.8Q4.2 -25.2 4.2 -15.2V43.8Z","Taurus":"M0 49.3Q-6.9 49.3 -13 46.6Q-19.1 43.9 -23.8 39.3Q-28.4 34.7 -31.1 28.6Q-33.7 22.5 -33.7 15.6Q-33.7 6.4 -29.2 -1.3Q-24.7 -9 -16.9 -13.6Q-25.8 -19.5 -30.1 -27.9Q-33.1 -33.8 -35.5 -36.7Q-38 -39.5 -41.3 -40.4Q-44.5 -41.3 -50 -41.3V-49.3Q-44.1 -49.3 -39 -48.6Q-33.9 -48 -30.2 -44.2Q-28.4 -42.4 -26.8 -40.2Q-25.3 -38.1 -24 -35.5Q-21.4 -30.5 -18.1 -26.2Q-14.8 -21.8 -10.3 -20Q-5.5 -18.2 0 -18.2Q5.3 -18.2 10.2 -20.4Q15.1 -22.6 18.4 -26.8Q20.1 -29 21.5 -31.1Q22.9 -33.3 24.1 -35.6Q26.4 -40.3 30.3 -44.2Q34.2 -48.1 39.5 -48.6Q42.1 -48.9 44.7 -49.1Q47.4 -49.3 50 -49.3V-41.3Q44.7 -41.3 41.4 -40.4Q38.2 -39.5 35.7 -36.7Q33.2 -33.9 30.2 -28.1Q25.8 -19.6 16.8 -13.6Q24.7 -9 29.2 -1.3Q33.7 6.4 33.7 15.6Q33.7 22.6 31.1 28.7Q28.4 34.8 23.8 39.5Q19.1 44.1 13 46.7Q6.9 49.3 0 49.3ZM0 39.6Q6.6 39.6 12.1 36.4Q17.6 33.1 20.8 27.6Q24.1 22.1 24.1 15.6Q24.1 8.9 20.8 3.5Q17.6 -2 12.1 -5.3Q6.6 -8.5 0 -8.5Q-6.5 -8.5 -12 -5.3Q-17.6 -2 -20.8 3.5Q-24.1 8.9 -24.1 15.6Q-24.1 22.1 -20.8 27.6Q-17.6 33.1 -12 36.4Q-6.5 39.6 0 39.6Z","Gemini":"M-45 50V42.5Q-41 41 -36.9 39.8Q-32.9 38.6 -28.6 37.7V-37.7Q-33.7 -38.8 -37.8 -40Q-41.9 -41.2 -45 -42.5V-50Q-25.5 -42.1 0 -42.1Q25.5 -42.1 45 -50V-42.5Q38 -39.5 28.6 -37.6V37.7Q32.9 38.6 36.9 39.8Q40.9 41 45 42.5V50Q34.1 45.8 23.3 43.9Q12.5 42.1 0 42.1Q-12.2 42.1 -23 43.9Q-33.9 45.8 -45 50ZM-20.2 36.2Q-15.4 35.3 -10.3 35Q-5.3 34.6 0 34.6Q5.3 34.6 10.3 35Q15.4 35.3 20.2 36.2V-36Q10.3 -34.6 0 -34.6Q-10.2 -34.6 -20.2 -36Z","Cancer":"M-25.4 4.6Q-36.7 4.6 -43.3 -1.2Q-50 -7 -50 -16.6Q-50 -29.6 -38 -35.9Q-25.6 -42.4 1.2 -42.4Q9.3 -42.4 18.1 -41.1Q26.9 -39.8 35.3 -37.5Q43.6 -35.2 50 -32.2V-23.9Q39.4 -29 26.5 -31.7Q13.6 -34.4 1.2 -34.4Q-7.7 -34.4 -12.3 -33.3Q-7.4 -32.5 -4.1 -27.9Q-0.8 -23.4 -0.8 -16.6Q-0.8 -7 -7.4 -1.2Q-14.1 4.6 -25.4 4.6ZM-25.4 -3Q-18.4 -3 -14.1 -6.7Q-9.9 -10.3 -9.9 -16.6Q-9.9 -22.9 -14.1 -26.6Q-18.4 -30.3 -25.4 -30.3Q-32.6 -30.3 -36.7 -26.6Q-40.8 -22.9 -40.8 -16.6Q-40.8 -10.3 -36.6 -6.7Q-32.4 -3 -25.4 -3ZM-1.2 42.4Q-9.8 42.4 -19.1 41Q-28.4 39.5 -36.5 37.1Q-44.6 34.7 -50 32.2V23.9Q-39.4 28.8 -26.8 31.6Q-14.2 34.4 -1.2 34.4Q8.3 34.4 12.3 33.3Q7.6 32.7 4.2 28.1Q0.8 23.5 0.8 16.6Q0.8 7.1 7.5 1.2Q14.2 -4.6 25.4 -4.6Q36.7 -4.6 43.3 1.2Q50 7 50 16.6Q50 29.3 38.1 35.8Q26.1 42.4 -1.2 42.4ZM25.4 30.3Q32.6 30.3 36.7 26.6Q40.8 22.8 40.8 16.6Q40.8 10.5 36.8 6.7Q32.8 3 25.4 3Q18.1 3 14 6.7Q9.9 10.5 9.9 16.6Q9.9 22.8 14.1 26.6Q18.3 30.3 25.4 30.3Z","Leo":"M25.4 50Q18.3 50 14.2 45.5Q10.1 41 10.1 33.1Q10.1 28.1 11.8 22.1Q13.4 16 16.5 8.9Q22.8 -5.7 22.8 -19.1Q22.8 -26.4 20.4 -31.7Q17.9 -37 13.7 -39.9Q9.5 -42.7 4 -42.7Q-4 -42.7 -8.9 -37.4Q-13.7 -32.1 -13.7 -22.8Q-13.7 -18.2 -12.6 -14.1Q-7.5 -13.5 -3.7 -10.6Q0.2 -7.7 2.4 -3.5Q4.6 0.7 4.6 5.7Q4.6 11.1 1.9 15.7Q-0.8 20.2 -5.3 22.9Q-9.8 25.6 -15.3 25.6Q-20.8 25.6 -25.3 22.9Q-29.9 20.2 -32.6 15.7Q-35.3 11.1 -35.3 5.7Q-35.3 -1 -31.2 -6.4Q-27.2 -11.8 -20.7 -13.6Q-22 -17.7 -22 -22.6Q-22 -30.6 -18.6 -36.7Q-15.3 -42.8 -9.3 -46.4Q-3.4 -50 4.5 -50Q12.6 -50 18.5 -46.2Q24.5 -42.4 27.8 -35.6Q31 -28.7 31 -19.4Q31 -14.7 30.4 -9.9Q29.9 -5 28.2 0.8Q26.4 6.6 23.2 14.3Q18.4 25.9 18.4 33Q18.4 37.3 20.7 39.6Q22.9 42 26.5 42Q30.1 42 32.7 40.5L35.3 47.4Q30.8 50 25.4 50ZM-15.3 17.5Q-12.1 17.5 -9.4 15.9Q-6.7 14.3 -5.1 11.6Q-3.5 8.9 -3.5 5.7Q-3.5 2.5 -5.1 -0.3Q-6.7 -3 -9.4 -4.6Q-12.1 -6.2 -15.3 -6.2Q-18.4 -6.2 -21.2 -4.5Q-23.9 -2.9 -25.5 -0.2Q-27.2 2.5 -27.2 5.7Q-27.2 8.9 -25.6 11.5Q-24 14.2 -21.3 15.9Q-18.5 17.5 -15.3 17.5Z","Virgo":"M19.7 50Q15.3 46.5 13.4 37.4Q4.9 42 -3.3 43.3V36.3Q4.9 35 12.3 30.7Q11.9 27.2 11.9 23.4V-30.2Q11.9 -34.1 11.1 -38.1Q10.2 -42.1 8.7 -44.5Q7.2 -43.2 5 -40.3Q2.8 -37.4 0.7 -33.9Q-1.4 -30.5 -3 -27.4Q-4.6 -24.3 -4.8 -22.6V27.5H-12.4V-28.6Q-12.4 -32.6 -13.1 -36.6Q-13.9 -40.7 -15.6 -44.5Q-17.2 -43.2 -19.3 -40.3Q-21.5 -37.4 -23.6 -33.9Q-25.7 -30.5 -27.3 -27.4Q-28.9 -24.3 -29.1 -22.6V27.5H-36.7V-29.5Q-36.7 -37.2 -41.6 -50H-35.8Q-34.3 -47.6 -32.7 -43.9Q-31.2 -40.1 -29.8 -34.9Q-28.8 -36.8 -26.8 -39.6Q-24.8 -42.4 -22.5 -45.3Q-20.2 -48.2 -18.2 -50H-11.8Q-9.9 -47.2 -8.1 -42.8Q-6.3 -38.4 -5.6 -34.9Q-4.7 -36.9 -2.6 -39.6Q-0.5 -42.4 1.9 -45.2Q4.3 -48 6.3 -50H12.7Q16.4 -45 18 -40.1Q19.5 -35.2 19.5 -29.8V-20.8Q21 -23.6 23.6 -26.8Q26.2 -29.9 28.3 -31.7H34.6Q37.8 -28 39.7 -21.3Q41.6 -14.6 41.6 -6.5Q41.6 5.4 36.2 15.6Q30.7 25.8 20.3 33.2Q21.1 38.1 22.8 42.1Q24.5 46.2 27.8 50ZM19.5 25.4Q26.5 19.3 30.2 11.1Q34 2.9 34 -6.5Q34 -18.9 30.5 -26.1Q28.8 -24.4 26.5 -21.2Q24.2 -18 22.3 -14.7Q20.4 -11.3 19.5 -9.3Z","Libra":"M-50 13.8V5.4H-18.2Q-22.6 1.9 -25.3 -3.5Q-28 -9 -28 -14.2Q-28 -21.9 -24.3 -28.1Q-20.6 -34.2 -14.2 -37.9Q-7.8 -41.6 0 -41.6Q7.8 -41.6 14.1 -37.9Q20.5 -34.2 24.2 -28.1Q28 -21.9 28 -14.2Q28 -9.1 25.4 -3.7Q22.8 1.7 18.2 5.4H50V13.8H5.6V4.5Q11.7 2.5 15.7 -2.8Q19.6 -8 19.6 -14.2Q19.6 -19.9 17 -24.3Q14.5 -28.7 10 -31.3Q5.6 -33.9 0 -33.9Q-5.6 -33.9 -10 -31.2Q-14.5 -28.6 -17 -24.2Q-19.6 -19.7 -19.6 -14.2Q-19.6 -7.9 -15.6 -2.6Q-11.6 2.6 -5.6 4.5V13.8ZM-50 41.6V33.3H49.9V41.6Z","Scorpio":"M32 50 34.1 41.9H29.2Q21.1 41.9 16.4 38.6Q11.6 35.3 9.5 28.2Q7.4 21 7.4 9.4V-29.9Q7.4 -33.9 6.5 -37.9Q5.6 -41.9 4.1 -44.4Q2.5 -43 0.3 -40.1Q-1.9 -37.2 -4 -33.6Q-6.2 -30.1 -7.8 -27Q-9.4 -23.8 -9.6 -22.2V28.9H-17.3V-28.2Q-17.3 -32.3 -18.1 -36.4Q-18.9 -40.5 -20.7 -44.4Q-22.2 -43 -24.4 -40.1Q-26.6 -37.2 -28.8 -33.6Q-30.9 -30.1 -32.5 -27Q-34.1 -23.8 -34.4 -22.2V28.9H-42.1V-29.1Q-42.1 -37 -47.1 -50H-41.2Q-39.7 -47.6 -38.1 -43.8Q-36.5 -39.9 -35 -34.6Q-34 -36.5 -32 -39.4Q-29.9 -42.3 -27.6 -45.2Q-25.3 -48.1 -23.3 -50H-16.8Q-14.8 -47.1 -13 -42.7Q-11.2 -38.2 -10.5 -34.6Q-9.5 -36.6 -7.4 -39.4Q-5.3 -42.3 -2.8 -45.1Q-0.3 -48 1.7 -50H8.2Q11.9 -44.9 13.5 -39.9Q15.1 -35 15.1 -29.4V9.4Q15.1 19.3 16.5 24.9Q17.9 30.4 21 32.8Q24.1 35.1 29.2 35.1H34.1L32 27L47.1 38.5Z","Sagittarius":"M-43.5 49.9 -50 43.2 -18.3 11.3 -37.5 -7.6 -31 -14.1 -11.9 4.9 33.3 -40.6H-14V-49.9H47.1L50 -47.1V13.8H40.6V-34.4L-5.2 11.5L14.1 30.8L7.6 37.4L-11.8 18Z","Capricorn":"M-17.4 50V43.9Q-10 43.9 -4.2 39.4Q1.5 34.9 6.6 24.5Q3.8 20.1 2.8 14.5Q1.8 8.8 1.8 2.2V-28.3Q1.8 -33.4 0.6 -36.9Q-0.7 -40.3 -3.5 -44.4Q-5.1 -42.9 -7.2 -39.4Q-9.3 -35.9 -11.7 -31.1Q-14.1 -26.4 -16.4 -21Q-18.7 -15.7 -20.6 -10.5Q-22.5 -5.3 -23.6 -1Q-24.7 3.2 -24.7 5.8V28.8H-32.5V-11.3Q-32.5 -18.2 -32.8 -23.2Q-33.1 -28.1 -34 -31.2Q-35.7 -37.4 -39 -40.2Q-42.4 -42.9 -47.7 -42.9V-50Q-36.1 -50 -30.6 -42Q-25.2 -34 -25.1 -16.2V-15.9Q-24.1 -19.9 -21.9 -25.2Q-19.6 -30.5 -16.9 -35.7Q-14.1 -40.8 -11.6 -44.8Q-9.2 -48.7 -7.7 -50H2Q4 -47.7 5.7 -44.2Q7.4 -40.7 8.4 -37.1Q9.5 -33.4 9.5 -30.2V1.9Q9.5 12.8 11.6 17.1Q16.2 10.6 20.8 8.1Q25.3 5.6 30.7 5.6Q38.4 5.6 43 9.5Q47.7 13.5 47.7 20.3Q47.7 27.9 42.5 32.2Q37.4 36.5 28.5 36.5Q23.7 36.5 19.9 35.2Q16.1 33.8 11.7 30.1Q7.4 39.5 -0.3 44.8Q-8.1 50 -17.4 50ZM28.5 29.7Q34.1 29.7 37.4 27.1Q40.6 24.5 40.6 20.3Q40.6 17 37.9 14.6Q35.2 12.3 30.8 12.3Q26.6 12.3 22.7 14.8Q18.9 17.4 15.1 23.4Q17.1 25.9 21 27.8Q24.9 29.7 28.5 29.7Z","Aquarius":"M-46.4 -5.6 -50 -12.3 -20.8 -29.7 -13.6 -16.2 8.8 -30.2 16.4 -16.2 38.8 -30.2 50 -9.4 43.6 -5.6 36.1 -19.4 13.6 -5.6 6 -19.4 -16.4 -5.6 -24 -19.4ZM-46.4 30.2 -50 23.5 -20.8 6.1 -13.6 19.5 8.8 5.6 16.4 19.5 38.8 5.6 50 26.3 43.6 30.2 36.1 16.3 13.6 30.2 6 16.3 -16.4 30.2 -24 16.3Z","Pisces":"M-42.1 50Q-24.9 26.9 -23.6 4.7H-47.4V-3.9H-23.6Q-25.2 -26.7 -42.2 -50H-32.4Q-15.1 -29.1 -13.8 -3.9H13.8Q15.4 -29.7 32.4 -50H42.2Q24.9 -27 23.6 -3.9H47.4V4.7H23.6Q25.1 27 42.1 50H32.4Q15 29.7 13.8 4.7H-13.8Q-15.1 29.9 -32.4 50Z","Moon":"M-18.2 50Q-26.4 50 -33.1 48.1V43.4Q-20.4 43.4 -11 37.9Q-1.5 32.4 3.7 22.6Q8.9 12.8 8.9 0Q8.9 -12.8 3.7 -22.6Q-1.5 -32.4 -10.9 -37.9Q-20.2 -43.4 -33.1 -43.4V-48.1Q-26.4 -50 -18.2 -50Q-3.1 -50 8.4 -43.7Q20 -37.5 26.5 -26.2Q33.1 -15 33.1 0Q33.1 14.7 26.5 26Q20 37.3 8.4 43.7Q-3.1 50 -18.2 50ZM-18.1 45.7Q-8.6 45.7 -0.4 42.1Q7.9 38.5 13.9 32.2Q20 25.9 23.3 17.7Q26.7 9.4 26.7 0Q26.7 -9.5 23.3 -17.8Q20 -26.1 13.9 -32.3Q7.9 -38.6 -0.4 -42.1Q-8.6 -45.7 -18.1 -45.7Q-8 -43.5 -0.5 -37Q7 -30.4 11.1 -20.9Q15.2 -11.4 15.2 0Q15.2 11.2 11.1 20.8Q7 30.4 -0.5 36.9Q-8 43.4 -18.1 45.7Z","Mercury":"M-3.3 50V36.7H-17.8V30.9H-3.3V20.1Q-9.6 19.2 -14.6 15.7Q-19.7 12.1 -22.6 6.6Q-25.6 1.2 -25.6 -5.4Q-25.6 -12.2 -21.9 -18.2Q-18.2 -24.2 -12.2 -27.5Q-18.3 -30.9 -22 -37Q-25.6 -43 -25.6 -50H-19.4Q-19.4 -44.7 -16.8 -40.3Q-14.1 -35.9 -9.7 -33.2Q-5.3 -30.6 0 -30.6Q5.4 -30.6 9.8 -33.2Q14.3 -35.9 16.9 -40.3Q19.4 -44.7 19.4 -50H25.6Q25.6 -42.9 22 -36.8Q18.3 -30.8 12.2 -27.5Q18.3 -24.2 22 -18.3Q25.6 -12.4 25.6 -5.4Q25.6 1 22.6 6.5Q19.7 12 14.7 15.6Q9.7 19.2 3.3 20.1V30.9H17.8V36.7H3.3V50ZM0 14.1Q5.3 14.1 9.7 11.4Q14.1 8.8 16.8 4.4Q19.4 -0.1 19.4 -5.4Q19.4 -10.5 16.8 -14.8Q14.1 -19.1 9.7 -21.8Q5.3 -24.4 0 -24.4Q-5.3 -24.4 -9.7 -21.8Q-14.1 -19.2 -16.8 -14.9Q-19.4 -10.6 -19.4 -5.4Q-19.4 -0.2 -16.8 4.2Q-14.1 8.7 -9.7 11.4Q-5.3 14.1 0 14.1Z","Venus":"M-4.1 50V33.5H-22.1V26.3H-4.1V12.9Q-11.9 11.8 -18.2 7.4Q-24.4 3 -28.1 -3.9Q-31.8 -10.8 -31.8 -18.7Q-31.8 -27.3 -27.4 -34.4Q-23.1 -41.5 -15.8 -45.7Q-8.5 -50 0 -50Q8.7 -50 16 -45.7Q23.2 -41.5 27.5 -34.4Q31.8 -27.3 31.8 -18.7Q31.8 -10.9 28.1 -4Q24.4 2.8 18.2 7.3Q12.1 11.8 4.1 12.9V26.3H21.1V33.5H4.1V50ZM0 5.4Q6.6 5.4 12.1 2.1Q17.6 -1.1 20.8 -6.6Q24.1 -12.1 24.1 -18.7Q24.1 -25.1 20.8 -30.5Q17.6 -35.8 12.1 -39.1Q6.6 -42.4 0 -42.4Q-6.6 -42.4 -12.1 -39.1Q-17.6 -35.8 -20.8 -30.5Q-24.1 -25.1 -24.1 -18.7Q-24.1 -12.1 -20.8 -6.6Q-17.6 -1.1 -12.1 2.1Q-6.6 5.4 0 5.4Z","Mars":"M-9.3 50Q-19.8 50 -28.7 44.8Q-37.5 39.5 -42.9 30.6Q-48.2 21.7 -48.2 11Q-48.2 0.6 -42.9 -8.1Q-37.5 -16.9 -28.7 -22.1Q-19.8 -27.3 -9.3 -27.3Q3.1 -27.3 14 -19.7L31.4 -39.1L16.6 -46.4L48 -50L48.2 -18.4L39 -32.4L21.3 -12.5Q29.7 -2.2 29.7 11Q29.7 21.7 24.4 30.6Q19.2 39.5 10.3 44.8Q1.4 50 -9.3 50ZM-9.3 40.6Q-1.2 40.6 5.5 36.6Q12.3 32.6 16.3 25.8Q20.3 19.1 20.3 11Q20.3 3.2 16.3 -3.5Q12.3 -10.1 5.5 -14Q-1.2 -18 -9.3 -18Q-17.3 -18 -24.1 -14Q-30.8 -10.1 -34.8 -3.5Q-38.9 3.2 -38.9 11Q-38.9 19.1 -34.8 25.8Q-30.8 32.6 -24.1 36.6Q-17.3 40.6 -9.3 40.6Z","Jupiter":"M30.9 50V23.7H-40.2V14.6H-33.4Q-21.3 14.6 -12.6 10.2Q-3.9 5.8 0.8 -1.9Q5.6 -9.6 5.6 -19.3Q5.6 -29.9 0.4 -35.4Q-4.7 -40.9 -12.7 -40.9Q-20.5 -40.9 -25.7 -35.6Q-30.9 -30.3 -30.9 -21H-40.9Q-40.9 -29.5 -37.5 -36Q-34.1 -42.5 -27.7 -46.2Q-21.3 -50 -12.7 -50Q0.6 -50 8.1 -41.8Q15.5 -33.6 15.5 -20.1Q15.5 -14 13.7 -7.6Q11.8 -1.1 7.6 4.6Q3.5 10.3 -3.9 14.6H30.9V-48.3H40.9V50Z","Saturn":"M-22.9 50V-30H-32.9V-37.1H-22.9V-50H-13.7V-37.1H10.7V-30H-13.7V-18Q-13.7 -15.1 -13.9 -12.8Q-14.1 -10.4 -14.3 -8.3H-13.6Q-10.3 -13.6 -4.5 -16.4Q1.3 -19.2 8.6 -19.2Q21.3 -19.2 27.1 -12.8Q32.9 -6.4 32.9 5.5Q32.9 11.7 28.9 20.8Q24.9 29.9 24.9 33.9Q24.9 38 26.4 42.6Q28 47.1 29.9 50H19.9Q18 47.1 16.6 42.4Q15.3 37.6 15.3 33.4Q15.3 28.3 19.2 19.2Q23.3 9.7 23.3 5.5Q23.3 -3.4 19.2 -7.3Q15.1 -11.2 7 -11.2Q-3.4 -11.2 -8.6 -4.7Q-13.7 1.8 -13.7 16.1V50Z","Uranus":"M0.2 50Q-4.6 50 -8.6 47.7Q-12.5 45.3 -14.8 41.4Q-17.2 37.4 -17.2 32.6Q-17.2 26.7 -13.6 22Q-10 17.3 -4.5 15.9V-10.8H-23.5V20.8H-46V11.7H-33.2V-40.9H-46V-50H-23.5V-19.5H-4.5V-50H4.5V-19.5H23.5V-50H46V-40.9H33.2V11.7H46V20.8H23.5V-10.8H4.5V15.8Q10.3 17.3 13.9 22.1Q17.6 26.8 17.6 32.6Q17.6 37.3 15.3 41.2Q13 45.2 9.1 47.6Q5.2 50 0.2 50ZM0.2 41.6Q4.1 41.6 6.6 39Q9.2 36.5 9.2 32.6Q9.2 28.9 6.6 26.3Q3.9 23.7 0.2 23.7Q-3.7 23.7 -6.2 26.2Q-8.8 28.8 -8.8 32.6Q-8.8 36.5 -6.2 39Q-3.7 41.6 0.2 41.6Z","Neptune":"M-3.6 50V35.7H-19.2V29.5H-3.6V19Q-19.4 18 -27.8 7.8Q-36.2 -2.4 -36.2 -21.1V-27.7L-46.9 -26L-32.9 -41.5L-18.9 -26L-29.6 -27.7V-21.1Q-29.6 -5.9 -22.8 2.7Q-16 11.3 -3.6 12.4V-36.1L-14.3 -34.4L0 -50L14.3 -34.4L3.6 -36.1V12.4Q16 11.3 22.8 2.7Q29.6 -5.9 29.6 -21.1V-27.7L18.9 -26L32.9 -41.5L46.9 -26L36.2 -27.7V-21.1Q36.2 -2.4 27.8 7.8Q19.4 18 3.6 19V29.5H19.2V35.7H3.6V50Z","Pluto":"M-27.7 50V-50H-8.4Q10.4 -50 19 -43.3Q27.7 -36.7 27.7 -22.1Q27.7 -7.6 18.3 -1Q8.8 5.6 -10.8 5.6H-17.9V41.3H26.3V50ZM-17.9 -3.1H-9.2Q17.6 -3.1 17.6 -22.1Q17.6 -31.5 11.4 -36.4Q5.2 -41.3 -6.6 -41.3H-17.9Z","Chiron":"M0 50Q-12.9 50 -20.6 45.9Q-28.3 41.7 -28.3 35.2Q-28.3 29.2 -21.6 25.3Q-14.9 21.3 -3.8 20.5V-50H3.8V-30.2L18.3 -44.7L23.2 -39.8L3.8 -20.5L23.2 -1.2L18.3 3.7L3.8 -10.7V20.5Q15.1 21.3 21.7 25.3Q28.3 29.3 28.3 35.2Q28.3 41.4 20.6 45.7Q12.9 50 0 50ZM0 42.4Q9.4 42.4 14 40.4Q18.8 38.3 18.8 35.2Q18.8 31.8 13.9 30Q8.6 28.1 0 28.1Q-4.9 28.1 -8.4 28.6Q-12 29.1 -14.3 30.2Q-18.7 32.3 -18.7 35.2Q-18.7 38.3 -14 40.4Q-9.2 42.4 0 42.4Z","Lilith":"M-3.7 50V33.5H-21.6V26.4H-3.7V13Q-12 8.1 -16.7 0.6Q-21.3 -6.9 -21.3 -15.5Q-21.3 -25.2 -15.9 -32.9Q-10.5 -40.7 -0.8 -45.4Q8.8 -50 21.6 -50V-48.8Q14.3 -47.7 8.5 -42.8Q2.6 -37.8 -0.8 -30.6Q-4.3 -23.5 -4.3 -15.5Q-4.3 -7.6 -0.8 -0.4Q2.7 6.9 8.6 11.7Q14.5 16.6 21.6 17.7V18.9Q11.9 18.9 4.6 16.5V26.4H21.5V33.5H4.6V50Z","NNode":"M-27.7 48.8Q-33.1 48.8 -37.7 46.2Q-42.2 43.5 -45 39Q-47.8 34.4 -47.8 28.7Q-47.8 20.4 -41.8 14.4Q-50 1.8 -50 -10.3Q-50 -21.7 -44.1 -30.4Q-38.3 -39 -27.1 -43.9Q-15.9 -48.8 0 -48.8Q15.9 -48.8 27.1 -43.9Q38.3 -39 44.1 -30.3Q50 -21.6 50 -10.3Q50 1.7 41.8 14.2Q44.6 17 46.2 20.7Q47.8 24.5 47.8 28.7Q47.8 34.4 45 39Q42.2 43.5 37.7 46.2Q33.1 48.8 27.7 48.8Q22.2 48.8 17.6 46.2Q13.1 43.5 10.3 39Q7.5 34.4 7.5 28.7Q7.5 23 10.3 18.4Q13.1 13.8 17.6 11.2Q22.2 8.5 27.7 8.5Q31.1 8.5 35 9.9Q38.3 5 39.9 -0.1Q41.4 -5.2 41.4 -10.3Q41.4 -23.6 30.7 -31.9Q19.9 -40.3 0 -40.3Q-13.2 -40.3 -22.5 -36.4Q-31.7 -32.6 -36.6 -25.9Q-41.4 -19.1 -41.4 -10.3Q-41.4 -5.4 -39.9 -0.3Q-38.3 4.7 -35 9.9Q-31.5 8.5 -27.7 8.5Q-22.2 8.5 -17.6 11.2Q-13.1 13.8 -10.3 18.4Q-7.5 23 -7.5 28.7Q-7.5 34.4 -10.3 39Q-13.1 43.5 -17.6 46.2Q-22.2 48.8 -27.7 48.8ZM-27.7 40.7Q-22.6 40.7 -19.1 37.2Q-15.7 33.7 -15.7 28.7Q-15.7 23.6 -19.1 20.2Q-22.5 16.7 -27.7 16.7Q-32.7 16.7 -36.2 20.2Q-39.6 23.6 -39.6 28.7Q-39.6 33.7 -36.1 37.2Q-32.6 40.7 -27.7 40.7ZM27.7 40.7Q32.7 40.7 36.2 37.2Q39.6 33.7 39.6 28.7Q39.6 23.6 36.2 20.2Q32.7 16.7 27.7 16.7Q22.6 16.7 19.1 20.1Q15.7 23.5 15.7 28.7Q15.7 33.7 19.1 37.2Q22.6 40.7 27.7 40.7Z","SNode":"M0 48.8Q-15.9 48.8 -27.1 43.9Q-38.3 39 -44.1 30.3Q-50 21.6 -50 10.3Q-50 -2 -41.8 -14.4Q-47.8 -20.4 -47.8 -28.7Q-47.8 -34.3 -45.1 -38.8Q-42.4 -43.4 -37.8 -46.1Q-33.2 -48.8 -27.7 -48.8Q-22.1 -48.8 -17.5 -46.1Q-12.9 -43.4 -10.2 -38.8Q-7.5 -34.3 -7.5 -28.7Q-7.5 -23.1 -10.2 -18.5Q-12.9 -14 -17.5 -11.2Q-22.1 -8.5 -27.7 -8.5Q-29.6 -8.5 -31.4 -8.9Q-33.2 -9.3 -35 -9.9Q-38.3 -4.8 -39.9 0.3Q-41.4 5.4 -41.4 10.3Q-41.4 23.6 -30.6 31.9Q-19.8 40.3 0 40.3Q13.4 40.3 22.5 36.4Q31.7 32.6 36.6 25.9Q41.4 19.1 41.4 10.3Q41.4 5.1 39.9 0.1Q38.3 -5 35 -9.9Q33.1 -9.3 31.3 -8.9Q29.4 -8.5 27.7 -8.5Q22.1 -8.5 17.5 -11.2Q12.9 -14 10.2 -18.5Q7.5 -23.1 7.5 -28.7Q7.5 -34.3 10.2 -38.8Q12.9 -43.4 17.5 -46.1Q22.1 -48.8 27.7 -48.8Q33.2 -48.8 37.8 -46.1Q42.4 -43.4 45.1 -38.8Q47.8 -34.3 47.8 -28.7Q47.8 -20.2 41.8 -14.2Q50 -1.8 50 10.3Q50 21.6 44.1 30.3Q38.3 39 27.1 43.9Q15.9 48.8 0 48.8ZM-27.7 -16.7Q-22.6 -16.7 -19.1 -20.2Q-15.7 -23.6 -15.7 -28.7Q-15.7 -33.7 -19.1 -37.2Q-22.6 -40.7 -27.7 -40.7Q-32.7 -40.7 -36.2 -37.1Q-39.6 -33.6 -39.6 -28.7Q-39.6 -23.6 -36.2 -20.2Q-32.7 -16.7 -27.7 -16.7ZM27.7 -16.7Q32.7 -16.7 36.2 -20.2Q39.6 -23.6 39.6 -28.7Q39.6 -33.7 36.1 -37.2Q32.6 -40.7 27.7 -40.7Q22.6 -40.7 19.1 -37.2Q15.7 -33.7 15.7 -28.7Q15.7 -23.6 19.1 -20.2Q22.6 -16.7 27.7 -16.7Z","Sun":"M0-50A50 50 0 1 1 0 50A50 50 0 1 1 0-50ZM0-38A38 38 0 1 0 0 38A38 38 0 1 0 0-38ZM0-11A11 11 0 1 1 0 11A11 11 0 1 1 0-11Z","Fortune":"M0-50A50 50 0 1 1 0 50A50 50 0 1 1 0-50ZM0-40A40 40 0 1 0 0 40A40 40 0 1 0 0-40ZM-32.8-24.3L-24.3-32.8L0-8.5L24.3-32.8L32.8-24.3L8.5 0L32.8 24.3L24.3 32.8L0 8.5L-24.3 32.8L-32.8 24.3L-8.5 0Z"};

/* Built-in city list (GeoNames, CC BY 4.0), used when the online place search is unavailable */
(function(r){r.CDS_CITIES={z:["Africa/Abidjan","Africa/Accra","Africa/Addis_Ababa","Africa/Algiers","Africa/Bamako","Africa/Brazzaville","Africa/Cairo","Africa/Casablanca","Africa/Conakry","Africa/Dakar","Africa/Dar_es_Salaam","Africa/Harare","Africa/Johannesburg","Africa/Kampala","Africa/Khartoum","Africa/Kinshasa","Africa/Lagos","Africa/Lome","Africa/Luanda","Africa/Lubumbashi","Africa/Lusaka","Africa/Mogadishu","Africa/Monrovia","Africa/Nairobi","Africa/Ouagadougou","America/Anchorage","America/Argentina/Buenos_Aires","America/Argentina/Cordoba","America/Bahia","America/Bogota","America/Boise","America/Caracas","America/Chicago","America/Ciudad_Juarez","America/Denver","America/Detroit","America/Edmonton","America/Fortaleza","America/Guayaquil","America/Halifax","America/Havana","America/Indiana/Indianapolis","America/Kentucky/Louisville","America/La_Paz","America/Lima","America/Los_Angeles","America/Manaus","America/Mexico_City","America/New_York","America/Phoenix","America/Recife","America/Regina","America/Santiago","America/Santo_Domingo","America/Sao_Paulo","America/Tijuana","America/Toronto","America/Vancouver","America/Winnipeg","Asia/Aden","Asia/Almaty","Asia/Baghdad","Asia/Baku","Asia/Bangkok","Asia/Beirut","Asia/Damascus","Asia/Dhaka","Asia/Dubai","Asia/Ho_Chi_Minh","Asia/Hong_Kong","Asia/Jakarta","Asia/Kabul","Asia/Karachi","Asia/Kolkata","Asia/Manila","Asia/Novosibirsk","Asia/Phnom_Penh","Asia/Pyongyang","Asia/Riyadh","Asia/Seoul","Asia/Shanghai","Asia/Singapore","Asia/Taipei","Asia/Tashkent","Asia/Tehran","Asia/Tokyo","Asia/Urumqi","Asia/Yangon","Australia/Adelaide","Australia/Brisbane","Australia/Hobart","Australia/Melbourne","Australia/Perth","Australia/Sydney","Europe/Berlin","Europe/Bucharest","Europe/Budapest","Europe/Dublin","Europe/Istanbul","Europe/Kyiv","Europe/London","Europe/Madrid","Europe/Minsk","Europe/Moscow","Europe/Paris","Europe/Rome","Europe/Stockholm","Europe/Vienna","Europe/Warsaw","Pacific/Auckland","Pacific/Honolulu"],c:"Shanghai, China|31.222|121.458|80\nBeijing, China|39.907|116.397|80\nShenzhen, China|22.546|114.068|80\nGuangzhou, China|23.117|113.250|80\nKinshasa, Democratic Republic of the Congo|-4.328|15.314|15\nIstanbul, Turkey|41.014|28.950|98\nLagos, Nigeria|6.454|3.395|16\nHo Chi Minh City, Vietnam|10.823|106.630|68\nChengdu, China|30.667|104.067|80\nLahore, Pakistan|31.558|74.351|72\nMumbai, India|19.073|72.883|73\nS\u00e3o Paulo, Brazil|-23.547|-46.636|54\nMexico City, Mexico|19.428|-99.128|47\nKarachi, Pakistan|24.861|67.010|72\nTianjin, China|39.142|117.177|80\nDelhi, India|28.652|77.231|73\nWuhan, China|30.583|114.267|80\nMoscow, Russia|55.752|37.618|103\nDhaka, Bangladesh|23.710|90.407|66\nSeoul, South Korea|37.566|126.978|79\nTokyo, Japan|35.690|139.692|85\nDongguan, China|23.018|113.749|80\nCairo, Egypt|30.063|31.250|6\nXi\u2019an, China|34.258|108.929|80\nJohannesburg, South Africa|-26.202|28.044|12\nNanjing, China|32.062|118.778|80\nHangzhou, China|30.294|120.161|80\nFoshan, China|23.027|113.131|80\nLondon, United Kingdom|51.509|-0.126|100\nNew York City, NY, USA|40.714|-74.006|48\nJakarta, Indonesia|-6.215|106.845|70\nBengaluru, India|12.972|77.594|73\nHanoi, Vietnam|21.024|105.841|63\nTaipei, Taiwan|25.053|121.526|82\nLima, Peru|-12.043|-77.028|44\nBogot\u00e1, Colombia|4.610|-74.082|29\nChongqing, China|29.560|106.558|80\nHong Kong, Hong Kong|22.278|114.175|69\nBaghdad, Iraq|33.341|44.401|61\nWuzhong, China|37.987|106.201|80\nQingdao, China|36.065|120.380|80\nTehran, Iran|35.694|51.422|84\nShenyang, China|41.792|123.433|80\nHyderabad, India|17.384|78.456|73\nRio de Janeiro, Brazil|-22.906|-43.182|54\nSuzhou, China|31.304|120.595|80\nPuxi, China|31.244|121.466|80\nAhmedabad, India|23.026|72.587|73\nAbidjan, Ivory Coast|5.354|-4.002|0\nPudong, China|31.240|121.501|80\nSydney, Australia|-33.868|151.207|93\nSingapore, Singapore|1.290|103.850|81\nMelbourne, Australia|-37.814|144.963|91\nDar es Salaam, Tanzania|-6.823|39.270|10\nSaint Petersburg, Russia|59.939|30.314|103\nAlexandria, Egypt|31.202|29.916|6\nHarbin, China|45.750|126.650|80\nBangkok, Thailand|13.754|100.501|63\nHefei, China|31.864|117.281|80\nDalian, China|38.912|121.602|80\nKano, Nigeria|12.000|8.517|16\nSantiago, Chile|-33.457|-70.648|52\nCape Town, South Africa|-33.926|18.423|12\nPeshawar, Pakistan|34.008|71.578|72\nChangchun, China|43.880|125.323|80\nJeddah, Saudi Arabia|21.490|39.186|78\nChennai, India|13.088|80.278|73\nKolkata, India|22.563|88.363|73\nXiamen, China|24.480|118.082|80\nSurat, India|21.196|72.830|73\nYangon, Myanmar|16.805|96.156|87\nBao'an, China|22.552|113.883|80\nKabul, Afghanistan|34.528|69.172|71\nNairobi, Kenya|-1.283|36.817|23\nWuxi, China|31.569|120.289|80\nGiza, Egypt|30.009|31.209|6\nJinan, China|36.668|116.997|80\nTaiyuan, China|37.869|112.560|80\nZhengzhou, China|34.758|113.649|80\nBamako, Mali|12.609|-7.975|4\nRiyadh, Saudi Arabia|24.688|46.722|78\nNew Taipei City, Taiwan|25.062|121.457|82\nNew Territories, Hong Kong|22.424|114.111|69\nShijiazhuang, China|38.041|114.479|80\nChattogram, Bangladesh|22.338|91.832|66\nAddis Ababa, Ethiopia|9.025|38.747|2\nKunming, China|25.039|102.718|80\nZhongshan, China|22.523|113.379|80\nNanning, China|22.817|108.317|80\nShantou, China|23.355|116.679|80\nLos Angeles, CA, USA|34.052|-118.244|45\nFaisalabad, Pakistan|31.416|73.090|72\nDubai, United Arab Emirates|25.077|55.309|67\nYokohama, Japan|35.433|139.650|85\nFuzhou, China|26.061|119.306|80\nNingbo, China|29.878|121.549|80\nCasablanca, Morocco|33.588|-7.611|7\nIbadan, Nigeria|7.378|3.906|16\nPuyang, China|29.457|119.889|80\nAnkara, Turkey|39.920|32.854|98\nShiyan, China|32.648|110.778|80\nBerlin, Germany|52.524|13.411|94\nTangshan, China|39.644|118.183|80\nRawalpindi, Pakistan|33.597|73.048|72\nL\u00fcliang, China|37.519|111.144|80\nDurban, South Africa|-29.858|31.029|12\nChangzhou, China|31.774|119.954|80\nBusan, South Korea|35.102|129.030|79\nMadrid, Spain|40.416|-3.703|101\nPyongyang, North Korea|39.034|125.754|77\nZibo, China|36.791|118.063|80\nPune, India|18.520|73.855|73\nBursa, Turkey|40.196|29.060|98\nChangsha, China|28.199|112.971|80\nQuezon City, Philippines|14.649|121.051|74\nJaipur, India|26.920|75.788|73\nGuiyang, China|26.583|106.717|80\n\u00dcr\u00fcmqi, China|43.801|87.600|86\nSurabaya, Indonesia|-7.249|112.751|70\nIncheon, South Korea|37.456|126.705|79\nLanzhou, China|36.057|103.840|80\nCaracas, Venezuela|10.488|-66.879|31\nKyiv, Ukraine|50.455|30.524|99\n\u0130zmir, Turkey|38.413|27.138|98\nHuizhou, China|23.111|114.415|80\nBuenos Aires, Argentina|-34.613|-58.377|26\nHaikou, China|20.034|110.347|80\nTaichung, Taiwan|24.147|120.684|82\nKanpur, India|26.465|80.350|73\nToronto, Canada|43.706|-79.399|56\nQuito, Ecuador|-0.230|-78.525|38\nBrisbane, Australia|-27.468|153.028|89\nLuanda, Angola|-8.837|13.234|18\nOsaka, Japan|34.694|135.501|85\nLinyi, China|35.063|118.343|80\nBaoding, China|38.873|115.462|80\nKaohsiung, Taiwan|22.616|120.313|82\nBrooklyn, NY, USA|40.650|-73.950|48\nGuayaquil, Ecuador|-2.196|-79.886|38\nBelo Horizonte, Brazil|-19.921|-43.938|54\nMinhang, China|31.109|121.375|80\nBazhong, China|31.869|106.744|80\nSalvador, Brazil|-12.976|-38.491|28\nAbuja, Nigeria|9.058|7.495|16\nGazipur, Bangladesh|23.998|90.422|66\nChicago, IL, USA|41.850|-87.650|32\nWenzhou, China|27.999|120.667|80\nBekasi, Indonesia|-6.235|106.990|70\nDakar, Senegal|14.694|-17.444|9\nHaiphong, Vietnam|20.865|106.683|63\nYunfu, China|22.928|112.038|80\nNavi Mumbai, India|19.037|73.016|73\nMogadishu, Somalia|2.037|45.344|21\nKumasi, Ghana|6.688|-1.624|1\nBandung, Indonesia|-6.922|107.607|70\nGujranwala, Pakistan|32.156|74.187|72\nHuai'an, China|33.589|119.019|80\nMedan, Indonesia|3.583|98.667|70\nLucknow, India|26.839|80.923|73\nOuagadougou, Burkina Faso|12.366|-1.534|24\nNagpur, India|21.146|79.085|73\nFortaleza, Brazil|-3.717|-38.543|37\nCali, Colombia|3.431|-76.520|29\nPerth, Australia|-31.952|115.861|92\nDaegu, South Korea|35.870|128.591|79\nAlgiers, Algeria|36.732|3.087|3\nNanchang, China|28.684|115.853|80\nBaku, Azerbaijan|40.378|49.892|62\nHohhot, China|40.811|111.652|80\nNagoya, Japan|35.181|136.906|85\nRome, Italy|41.892|12.511|105\nQueens, NY, USA|40.681|-73.837|48\nHouston, TX, USA|29.763|-95.363|32\nMashhad, Iran|36.298|59.606|84\nShaoxing, China|30.002|120.579|80\nNantong, China|32.030|120.875|80\nBaoshan, China|31.408|121.490|80\nKowloon, Hong Kong|22.317|114.183|69\nYantai, China|37.476|121.441|80\nGaziantep, Turkey|37.059|37.383|98\nLubumbashi, Democratic Republic of the Congo|-11.661|27.479|19\nManaus, Brazil|-3.102|-60.025|46\nLusaka, Zambia|-15.407|28.287|20\nBras\u00edlia, Brazil|-15.780|-47.930|54\nZhuhai, China|22.277|113.568|80\nSanto Domingo, Dominican Republic|18.472|-69.892|53\nLom\u00e9, Togo|6.129|1.222|17\nMultan, Pakistan|30.197|71.478|72\nHavana, Cuba|23.133|-82.383|40\nDepok, Indonesia|-6.400|106.819|70\nBaotou, China|40.652|109.844|80\nParis, France|48.853|2.349|104\nCoimbatore, India|11.006|76.966|73\nQingyang, China|35.710|107.645|80\nPort Harcourt, Nigeria|4.777|7.013|16\nPretoria, South Africa|-25.745|28.188|12\nC\u00f3rdoba, Argentina|-31.406|-64.189|27\nMbuji-Mayi, Democratic Republic of the Congo|-6.136|23.590|19\nAleppo, Syria|36.201|37.161|65\nKunshan, China|31.378|120.954|80\nAl Maw\u015fil al Jad\u012bdah, Iraq|36.333|43.106|61\nWeifang, China|36.710|119.102|80\nZunyi, China|27.687|106.907|80\nAl Ba\u015frah al Qad\u012bmah, Iraq|30.503|47.815|61\nLa Paz, Bolivia|-16.500|-68.150|43\nLianyungang, China|34.598|119.216|80\nMedell\u00edn, Colombia|6.245|-75.572|29\nIndore, India|22.718|75.833|73\nBrazzaville, Republic of the Congo|-4.266|15.283|5\nTashkent, Uzbekistan|41.265|69.216|83\nGanzhou, China|25.847|114.933|80\nAlmaty, Kazakhstan|43.252|76.912|60\nKhartoum, Sudan|15.552|32.532|14\nHamburg, Germany|53.551|9.993|94\nSapporo, Japan|43.067|141.350|85\nSongjiang, China|31.034|121.223|80\nAccra, Ghana|5.556|-0.197|1\nCuritiba, Brazil|-25.428|-49.273|54\nOrdos, China|39.609|109.782|80\nSanaa, Yemen|15.355|44.206|59\nConakry, Guinea|9.538|-13.677|8\nTangerang, Indonesia|-6.178|106.630|70\nTijuana, Mexico|32.503|-117.004|55\nHyderabad, Pakistan|25.397|68.377|72\nBeirut, Lebanon|33.893|35.502|64\nJieyang, China|23.542|116.366|80\nJilin, China|43.847|126.561|80\nJiading, China|31.386|121.245|80\nBucharest, Romania|44.432|26.106|95\nCamayenne, Guinea|9.535|-13.688|8\nKakamega, Kenya|0.284|34.752|23\nShangqiu, China|34.414|115.656|80\nNanchong, China|30.795|106.085|80\nTainan, Taiwan|22.991|120.213|82\nDatong, China|40.094|113.291|80\nKaduna, Nigeria|10.526|7.439|16\nOmdurman, Sudan|15.645|32.478|14\nDavao, Philippines|7.073|125.613|74\nTh\u0101ne, India|19.197|72.964|73\nIztapalapa, Mexico|19.355|-99.062|47\nDiyarbak\u0131r, Turkey|37.914|40.217|98\nSanta Cruz de la Sierra, Bolivia|-17.786|-63.181|43\nVadodara, India|22.299|73.208|73\nAdana, Turkey|36.986|35.325|98\nNanyang, China|33.005|112.547|80\nAbu Dhabi, United Arab Emirates|24.451|54.397|67\nPalembang, Indonesia|-2.917|104.746|70\nSharjah, United Arab Emirates|25.334|55.412|67\nBhopal, India|23.255|77.403|73\nJiangmen, China|22.583|113.083|80\nBenin City, Nigeria|6.338|5.626|16\nJiangyin, China|31.911|120.263|80\nFuyang, China|32.900|115.817|80\nMontr\u00e9al, Canada|45.509|-73.588|56\nBayan Nur, China|40.741|107.386|80\nMaracaibo, Venezuela|10.642|-71.611|31\nChaozhou, China|23.654|116.623|80\nMinsk, Belarus|53.900|27.567|102\nBudapest, Hungary|47.498|19.040|96\nQingyuan, China|23.700|113.033|80\nTai\u2019an, China|36.185|117.120|80\nRasap\u016bdipalem, India|17.733|83.316|73\nPimpri-Chinchwad, India|18.619|73.804|73\nCaloocan, Philippines|14.650|120.968|74\nWarsaw, Poland|52.230|21.012|108\nSoweto, South Africa|-26.268|27.858|12\nSemarang, Indonesia|-6.993|110.421|70\nPuebla, Mexico|19.048|-98.207|47\nVienna, Austria|48.208|16.372|107\nBarcelona, Spain|41.389|2.159|101\nPatna, India|25.594|85.136|73\nMosul, Iraq|36.335|43.119|61\nKallakurichi, India|11.734|78.959|73\nKampala, Uganda|0.316|32.582|13\nXining, China|36.626|101.757|80\nChangshu, China|31.646|120.742|80\nHuainan, China|32.626|116.997|80\nRabat, Morocco|34.013|-6.833|7\nRecife, Brazil|-8.054|-34.881|50\nPhoenix, AZ, USA|33.448|-112.074|49\nSuzhou, China|33.636|116.979|80\nEcatepec de Morelos, Mexico|19.605|-99.061|47\nLu\u2019an, China|31.736|116.517|80\nValencia, Venezuela|10.162|-68.000|31\nLudhiana, India|30.912|75.854|73\nYancheng, China|33.358|120.157|80\nNovosibirsk, Russia|55.023|82.932|75\nErbil, Iraq|36.191|44.009|61\nFukuoka, Japan|33.600|130.417|85\nTaizhou, China|32.491|119.908|80\nDaqing, China|46.583|125.000|80\nManila, Philippines|14.604|120.982|74\nWuhu, China|31.353|118.429|80\nSantiago de Quer\u00e9taro, Mexico|20.588|-100.388|47\nDazhou, China|31.211|107.463|80\nYangzhou, China|32.397|119.436|80\nLe\u00f3n de los Aldama, Mexico|21.122|-101.683|47\nMakkah, Saudi Arabia|21.427|39.826|78\nPhiladelphia, PA, USA|39.952|-75.164|48\nPhnom Penh, Cambodia|11.562|104.916|76\nGuilin, China|25.280|110.296|80\nDamascus, Syria|33.510|36.291|65\nQuetta, Pakistan|30.184|67.001|72\nZhaoqing, China|23.049|112.461|80\nOnitsha, Nigeria|6.150|6.786|16\nMianyang, China|31.468|104.682|80\nAuckland, New Zealand|-36.849|174.763|109\nIsfahan, Iran|32.652|51.675|84\nWanzhou, China|30.765|108.396|80\nAstana, Kazakhstan|51.180|71.446|60\nHarare, Zimbabwe|-17.828|31.053|11\nMonrovia, Liberia|6.301|-10.797|22\nPutian, China|25.439|119.010|80\nKawasaki, Japan|35.521|139.717|85\nGoi\u00e2nia, Brazil|-16.679|-49.254|54\nSan Antonio, TX, USA|29.424|-98.494|32\nKobe, Japan|34.691|135.183|85\nStockholm, Sweden|59.329|18.069|106\nCiudad Ju\u00e1rez, Mexico|31.720|-106.461|33\nC\u1ea7n Th\u01a1, Vietnam|10.037|105.788|68\nMunich, Germany|48.137|11.575|94\nKhulna, Bangladesh|22.810|89.564|66\nManhattan, NY, USA|40.783|-73.966|48\nAdelaide, Australia|-34.929|138.599|88\nSan Diego, CA, USA|32.716|-117.165|45\nThe Bronx, NY, USA|40.850|-73.866|48\nDallas, TX, USA|32.783|-96.807|32\nCalgary, Canada|51.050|-114.085|36\nBirmingham, United Kingdom|52.481|-1.900|100\nDublin, Ireland|53.333|-6.249|97\nOttawa, Canada|45.411|-75.698|56\nEdmonton, Canada|53.550|-113.469|36\nJacksonville, FL, USA|30.332|-81.656|48\nFort Worth, TX, USA|32.725|-97.321|32\nSan Jose, CA, USA|37.339|-121.895|45\nAustin, TX, USA|30.267|-97.743|32\nColumbus, OH, USA|39.961|-82.999|48\nCharlotte, NC, USA|35.227|-80.843|48\nIndianapolis, IN, USA|39.768|-86.158|41\nSan Francisco, CA, USA|37.775|-122.419|45\nSeattle, WA, USA|47.606|-122.332|45\nWinnipeg, Canada|49.884|-97.147|58\nDenver, CO, USA|39.739|-104.985|34\nMississauga, Canada|43.579|-79.658|56\nWashington, DC, USA|38.895|-77.036|48\nNashville, TN, USA|36.166|-86.784|32\nOklahoma City, OK, USA|35.468|-97.516|32\nEl Paso, TX, USA|31.759|-106.487|34\nVancouver, Canada|49.250|-123.119|57\nBrampton, Canada|43.683|-79.766|56\nBoston, MA, USA|42.358|-71.060|48\nPortland, OR, USA|45.523|-122.676|45\nDetroit, MI, USA|42.331|-83.046|35\nLas Vegas, NV, USA|36.175|-115.137|45\nNew South Memphis, TN, USA|35.087|-90.057|32\nGold Coast, Australia|-28.000|153.431|89\nMemphis, TN, USA|35.150|-90.049|32\nGlasgow, United Kingdom|55.865|-4.258|100\nLouisville, KY, USA|38.254|-85.759|42\nBaltimore, MD, USA|39.290|-76.612|48\nSouth Boston, MA, USA|42.333|-71.049|48\nHamilton, Canada|43.250|-79.850|56\nManchester, United Kingdom|53.481|-2.237|100\nSurrey, Canada|49.106|-122.825|57\nAlbuquerque, NM, USA|35.084|-106.651|34\nMilwaukee, WI, USA|43.039|-87.906|32\nSheffield, United Kingdom|53.383|-1.466|100\nTucson, AZ, USA|32.222|-110.926|49\nFresno, CA, USA|36.748|-119.772|45\nLeeds, United Kingdom|53.796|-1.548|100\nQu\u00e9bec, Canada|46.812|-71.215|56\nSacramento, CA, USA|38.582|-121.494|45\nEdinburgh, United Kingdom|55.952|-3.196|100\nAtlanta, GA, USA|33.749|-84.388|48\nNewcastle, Australia|-32.930|151.780|93\nLiverpool, United Kingdom|53.411|-2.978|100\nMiami, FL, USA|25.774|-80.194|48\nOmaha, NE, USA|41.256|-95.940|32\nRaleigh, NC, USA|35.772|-78.639|48\nBristol, United Kingdom|51.455|-2.597|100\nKansas City, MO, USA|39.100|-94.579|32\nLong Beach, CA, USA|33.767|-118.189|45\nMesa, AZ, USA|33.422|-111.823|49\nHalifax, Canada|44.643|-63.577|39\nStaten Island, NY, USA|40.562|-74.140|48\nColorado Springs, CO, USA|38.834|-104.821|34\nVirginia Beach, VA, USA|36.853|-75.978|48\nLaval, Canada|45.570|-73.692|56\nLondon, Canada|42.983|-81.233|56\nOakland, CA, USA|37.804|-122.271|45\nChristchurch, New Zealand|-43.533|172.633|109\nTampa, FL, USA|27.948|-82.458|48\nTulsa, OK, USA|36.154|-95.993|32\nMinneapolis, MN, USA|44.980|-93.264|32\nSunshine Coast, Australia|-26.657|153.080|89\nWichita, KS, USA|37.692|-97.338|32\nArlington, TX, USA|32.736|-97.108|32\nWellington, New Zealand|-41.287|174.776|109\nBakersfield, CA, USA|35.373|-119.019|45\nCardiff, United Kingdom|51.480|-3.180|100\nLeicester, United Kingdom|52.639|-1.132|100\nCanberra, Australia|-35.283|149.128|93\nBradford, United Kingdom|53.794|-1.752|100\nCleveland, OH, USA|41.499|-81.695|48\nEtobicoke, Canada|43.644|-79.570|56\nNew Orleans, LA, USA|29.955|-90.075|32\nManukau City, New Zealand|-36.993|174.880|109\nAurora, CO, USA|39.729|-104.832|34\nHonolulu, HI, USA|21.307|-157.858|110\nAnaheim, CA, USA|33.835|-117.915|45\nBelfast, United Kingdom|54.597|-5.925|100\nCentral Coast, Australia|-33.430|151.371|93\nCoventry, United Kingdom|52.407|-1.512|100\nLogan City, Australia|-27.639|153.109|89\nWest Raleigh, NC, USA|35.787|-78.664|48\nMarkham, Canada|43.867|-79.266|56\nOrlando, FL, USA|28.538|-81.379|48\nBrent, United Kingdom|51.553|-0.302|100\nBirkenhead, United Kingdom|53.393|-3.015|100\nNottingham, United Kingdom|52.954|-1.150|100\nVaughan, Canada|43.836|-79.498|56\nLexington, KY, USA|37.989|-84.478|48\nIslington, United Kingdom|51.536|-0.103|100\nReading, United Kingdom|51.456|-0.971|100\nRiverside, CA, USA|33.953|-117.396|45\nCorpus Christi, TX, USA|27.801|-97.396|32\nLexington-Fayette, KY, USA|38.050|-84.459|48\nKingston upon Hull, United Kingdom|53.745|-0.335|100\nPreston, United Kingdom|53.763|-2.705|100\nCincinnati, OH, USA|39.127|-84.514|48\nSanta Ana, CA, USA|33.746|-117.868|45\nStockton, CA, USA|37.958|-121.291|45\nPittsburgh, PA, USA|40.441|-79.996|48\nSaint Paul, MN, USA|44.944|-93.093|32\nSouth Dublin, Ireland|53.290|-6.342|97\nSwansea, United Kingdom|51.621|-3.943|100\nNewcastle upon Tyne, United Kingdom|54.973|-1.614|100\nGatineau, Canada|45.477|-75.702|56\nSouthend-on-Sea, United Kingdom|51.538|0.714|100\nLincoln, NE, USA|40.800|-96.667|32\nVictoria, Canada|48.436|-123.352|57\nAnchorage, AK, USA|61.218|-149.900|25\nMeads, KY, USA|38.413|-82.709|48\nHenderson, NV, USA|36.040|-114.982|45\nGreensboro, NC, USA|36.073|-79.792|48\nBrighton, United Kingdom|50.828|-0.139|100\nPlano, TX, USA|33.020|-96.699|32\nGeelong, Australia|-38.147|144.361|91\nNewark, NJ, USA|40.736|-74.172|48\nMadison, WI, USA|43.073|-89.401|32\nWollongong, Australia|-34.424|150.893|93\nSt. Louis, MO, USA|38.627|-90.198|32\nDerby, United Kingdom|52.923|-1.477|100\nSouthampton, United Kingdom|50.904|-1.404|100\nSaskatoon, Canada|52.132|-106.669|51\nChula Vista, CA, USA|32.640|-117.084|45\nToledo, OH, USA|41.664|-83.555|48\nJersey City, NJ, USA|40.728|-74.078|48\nReno, NV, USA|39.530|-119.814|45\nWolverhampton, United Kingdom|52.585|-2.123|100\nChandler, AZ, USA|33.306|-111.841|49\nFort Wayne, IN, USA|41.131|-85.129|41\nPlymouth, United Kingdom|50.372|-4.143|100\nNorth Shore, New Zealand|-36.800|174.750|109\nStoke-on-Trent, United Kingdom|53.004|-2.185|100\nBuffalo, NY, USA|42.886|-78.878|48\nDurham, NC, USA|35.994|-78.899|48\nSt. Petersburg, FL, USA|27.771|-82.679|48\nIrvine, CA, USA|33.669|-117.823|45\nKitchener, Canada|43.425|-80.511|56\nMilton Keynes, United Kingdom|52.042|-0.756|100\nLaredo, TX, USA|27.506|-99.508|32\nHobart, Australia|-42.879|147.329|90\nBurnaby, Canada|49.266|-122.953|57\nLubbock, TX, USA|33.578|-101.855|32\nCity of Westminster, United Kingdom|51.498|-0.136|100\nGilbert, AZ, USA|33.353|-111.789|49\nNorthampton, United Kingdom|52.250|-0.883|100\nTri-Cities, WA, USA|46.245|-119.196|45\nWinston-Salem, NC, USA|36.100|-80.244|48\nGlendale, AZ, USA|33.539|-112.186|49\nNorfolk, VA, USA|36.847|-76.285|48\nOldham, United Kingdom|53.541|-2.118|100\nHialeah, FL, USA|25.858|-80.278|48\nGarland, TX, USA|32.913|-96.639|32\nScottsdale, AZ, USA|33.509|-111.899|49\nIrving, TX, USA|32.814|-96.949|32\nBoise, ID, USA|43.614|-116.203|30\nChesapeake, VA, USA|36.819|-76.275|48\nNorth Las Vegas, NV, USA|36.199|-115.118|45\nFremont, CA, USA|37.548|-121.989|45\nWindsor, Canada|42.300|-83.017|56\nSpokane, WA, USA|47.660|-117.429|45\nLongueuil, Canada|45.515|-73.468|56\nBexley, United Kingdom|51.442|0.149|100\nBaton Rouge, LA, USA|30.443|-91.187|32\nUpper West Side, NY, USA|40.787|-73.975|48\nRichmond, VA, USA|37.554|-77.460|48\nRegina, Canada|50.450|-104.618|51\nLuton, United Kingdom|51.880|-0.417|100\nCork, Ireland|51.898|-8.471|97\nParadise, NV, USA|36.097|-115.147|45\nTacoma, WA, USA|47.253|-122.444|45\nBarking, United Kingdom|51.533|0.083|100\nJamaica, NY, USA|40.691|-73.806|48\nSan Bernardino, CA, USA|34.108|-117.290|45\nArchway, United Kingdom|51.567|-0.134|100\nSalt Lake City, UT, USA|40.761|-111.891|34\nHuntsville, AL, USA|34.730|-86.586|32\nDes Moines, IA, USA|41.601|-93.609|32\nOakville, Canada|43.450|-79.683|56\nFontana, CA, USA|34.092|-117.435|45\nModesto, CA, USA|37.639|-120.997|45\nRichmond, Canada|49.170|-123.137|57\nRochester, NY, USA|43.155|-77.616|48\nMaryvale, AZ, USA|33.502|-112.178|49\nPortsmouth, United Kingdom|50.799|-1.091|100\nArlington, VA, USA|38.881|-77.104|48\nOxnard, CA, USA|34.197|-119.177|45\nColumbus, GA, USA|32.461|-84.988|48\nWorcester, MA, USA|42.263|-71.802|48\nMoreno Valley, CA, USA|33.938|-117.231|45\nLittle Rock, AR, USA|34.746|-92.290|32\nRichmond Hill, Canada|43.871|-79.437|56\nFayetteville, NC, USA|35.053|-78.878|48\nHuntington Beach, CA, USA|33.660|-117.999|45\nTallahassee, FL, USA|30.438|-84.281|48\nSwindon, United Kingdom|51.558|-1.781|100\nTownsville, Australia|-19.266|146.806|89\nYonkers, NY, USA|40.930|-73.898|48\nGlendale, CA, USA|34.143|-118.255|45\nCypress, TX, USA|29.969|-95.697|32\nAurora, IL, USA|41.761|-88.320|32\nAmarillo, TX, USA|35.222|-101.831|32\nAkron, OH, USA|41.081|-81.519|48\nVancouver, WA, USA|45.639|-122.661|45\nBirmingham, AL, USA|33.521|-86.802|32\nMontgomery, AL, USA|32.367|-86.300|32\nGrand Rapids, MI, USA|42.963|-85.668|35\nPeoria, AZ, USA|33.581|-112.237|49\nProvidence, RI, USA|41.824|-71.413|48\nKnoxville, TN, USA|35.961|-83.921|48\nSunrise Manor, NV, USA|36.211|-115.073|45\nGrand Prairie, TX, USA|32.746|-96.998|32\nShreveport, LA, USA|32.525|-93.750|32\nBrownsville, TX, USA|25.902|-97.497|32\nOverland Park, KS, USA|38.982|-94.671|32\nNewport News, VA, USA|36.980|-76.430|48\nMobile, AL, USA|30.694|-88.043|32\nFort Lauderdale, FL, USA|26.122|-80.143|48\nSanta Clarita, CA, USA|34.392|-118.543|45\nChattanooga, TN, USA|35.046|-85.310|48\nEast Flatbush, NY, USA|40.654|-73.930|48\nSpring Valley, NV, USA|36.108|-115.245|45\nSanta Rosa, CA, USA|38.440|-122.714|45\nEugene, OR, USA|44.052|-123.087|45\nTempe, AZ, USA|33.415|-111.909|49\nOceanside, CA, USA|33.196|-117.379|45\nSalem, OR, USA|44.943|-123.035|45\nGarden Grove, CA, USA|33.774|-117.941|45\nRancho Cucamonga, CA, USA|34.106|-117.593|45\nCape Coral, FL, USA|26.563|-81.950|48\nEast New York, NY, USA|40.667|-73.882|48\nSioux Falls, SD, USA|43.544|-96.728|32\nOntario, CA, USA|34.063|-117.651|45\nFort Collins, CO, USA|40.585|-105.084|34\nSpringfield, MO, USA|37.215|-93.298|32\nHollywood, CA, USA|34.098|-118.327|45\nElk Grove, CA, USA|38.409|-121.372|45\nClarksville, TN, USA|36.530|-87.359|32\nPembroke Pines, FL, USA|26.003|-80.224|48\nDeer Valley, AZ, USA|33.684|-112.135|49\nMurfreesboro, TN, USA|35.846|-86.390|32\nPort Saint Lucie, FL, USA|27.294|-80.350|48\nCorona, CA, USA|33.875|-117.566|45\nMcKinney, TX, USA|33.198|-96.615|32\nLancaster, CA, USA|34.698|-118.137|45\nCary, NC, USA|35.792|-78.781|48\nAlexandria, VA, USA|38.805|-77.047|48\nTempe Junction, AZ, USA|33.414|-111.943|49\nPalmdale, CA, USA|34.579|-118.116|45\nHayward, CA, USA|37.669|-122.081|45\nSalinas, CA, USA|36.678|-121.656|45\nSunnyvale, CA, USA|37.369|-122.036|45\nFrisco, TX, USA|33.151|-96.824|32\nSpringfield, MA, USA|42.101|-72.590|48\nEast Chattanooga, TN, USA|35.065|-85.249|48\nPasadena, TX, USA|29.691|-95.209|32\nJackson, MS, USA|32.299|-90.185|32\nPomona, CA, USA|34.055|-117.752|45\nKansas City, KS, USA|39.114|-94.627|32\nWashington Heights, NY, USA|40.850|-73.935|48\nLakewood, CO, USA|39.705|-105.081|34\nEscondido, CA, USA|33.119|-117.086|45\nAstoria, NY, USA|40.772|-73.930|48\nHollywood, FL, USA|26.011|-80.149|48\nBorough Park, NY, USA|40.634|-73.997|48\nValencia, CA, USA|34.444|-118.610|45\nRockford, IL, USA|42.271|-89.094|32\nEast Hampton, VA, USA|37.037|-76.332|48\nJoliet, IL, USA|41.525|-88.083|32\nSavannah, GA, USA|32.084|-81.100|48\nPaterson, NJ, USA|40.917|-74.172|48\nBridgeport, CT, USA|41.179|-73.189|48\nNaperville, IL, USA|41.786|-88.147|32\nGainesville, FL, USA|29.652|-82.325|48\nMesquite, TX, USA|32.767|-96.599|32\nSyracuse, NY, USA|43.048|-76.147|48\nTorrance, CA, USA|33.836|-118.341|45\nSurprise, AZ, USA|33.631|-112.333|49\nMetairie Terrace, LA, USA|29.979|-90.164|32\nColumbia, SC, USA|34.001|-81.035|48\nPasadena, CA, USA|34.148|-118.145|45\nOrange, CA, USA|33.788|-117.853|45\nFullerton, CA, USA|33.870|-117.925|45\nKilleen, TX, USA|31.117|-97.728|32\nMcAllen, TX, USA|26.203|-98.230|32\nBellevue, WA, USA|47.610|-122.201|45\nMetairie, LA, USA|29.984|-90.153|32\nHampton, VA, USA|37.030|-76.345|48\nMiramar, FL, USA|25.987|-80.232|48\nVan Nuys, CA, USA|34.187|-118.449|45\nWest Valley City, UT, USA|40.692|-112.001|34\nDayton, OH, USA|39.759|-84.192|48\nOlathe, KS, USA|38.881|-94.819|32\nWarren, MI, USA|42.490|-83.013|35\nThornton, CO, USA|39.868|-104.972|34\nCarrollton, TX, USA|32.954|-96.890|32\nCharleston, SC, USA|32.776|-79.933|48\nMidland, TX, USA|31.997|-102.078|32\nWaco, TX, USA|31.549|-97.147|32\nSterling Heights, MI, USA|42.580|-83.030|35\nDenton, TX, USA|33.215|-97.133|32\nCedar Rapids, IA, USA|42.008|-91.644|32\nNew Haven, CT, USA|41.308|-72.928|48\nRoseville, CA, USA|38.752|-121.288|45\nVisalia, CA, USA|36.330|-119.292|45\nCoral Springs, FL, USA|26.271|-80.271|48\nThousand Oaks, CA, USA|34.171|-118.838|45\nColumbia, MO, USA|38.952|-92.334|32\nElizabeth, NJ, USA|40.664|-74.211|48\nStamford, CT, USA|41.053|-73.539|48\nConcord, CA, USA|37.978|-122.031|45\nNorman, OK, USA|35.223|-97.439|32\nAlhambra, AZ, USA|33.498|-112.134|49\nAthens, GA, USA|33.961|-83.378|48\nKent, WA, USA|47.381|-122.235|45\nSimi Valley, CA, USA|34.269|-118.781|45\nEast Los Angeles, CA, USA|34.024|-118.172|45\nSanta Clara, CA, USA|37.354|-121.955|45\nSunset Park, NY, USA|40.645|-74.012|48\nTopeka, KS, USA|39.048|-95.678|32\nAbilene, TX, USA|32.449|-99.733|32\nKoreatown, CA, USA|34.058|-118.301|45\nSheepshead Bay, NY, USA|40.591|-73.945|48\nAmherst, NY, USA|42.978|-78.800|48\nVictorville, CA, USA|34.536|-117.291|45\nVallejo, CA, USA|38.104|-122.257|45\nLafayette, LA, USA|30.224|-92.020|32\nChico, CA, USA|39.728|-121.837|45\nNorth Stamford, CT, USA|41.138|-73.543|48\nHartford, CT, USA|41.764|-72.685|48\nBerkeley, CA, USA|37.872|-122.273|45\nWest Palm Beach, FL, USA|26.715|-80.053|48\nAllentown, PA, USA|40.608|-75.490|48\nEvansville, IN, USA|37.975|-87.556|32\nPalm Bay, FL, USA|28.034|-80.589|48\nFargo, ND, USA|46.877|-96.790|32\nClearwater, FL, USA|27.966|-82.800|48\nIndependence, MO, USA|39.091|-94.416|32\nBillings, MT, USA|45.783|-108.501|34\nAnn Arbor, MI, USA|42.278|-83.741|35\nEl Monte, CA, USA|34.069|-118.028|45\nHarlem, NY, USA|40.808|-73.945|48\nWestminster, CO, USA|39.837|-105.037|34\nRound Rock, TX, USA|30.508|-97.679|32\nWilmington, NC, USA|34.236|-77.946|48\nEast Harlem, NY, USA|40.795|-73.942|48\nArvada, CO, USA|39.803|-105.087|34\nBeaumont, TX, USA|30.086|-94.102|32\nProvo, UT, USA|40.234|-111.659|34\nPeoria, IL, USA|40.694|-89.589|32\nCarlsbad, CA, USA|33.158|-117.351|45\nOdessa, TX, USA|31.846|-102.368|32\nSpringfield, IL, USA|39.802|-89.644|32\nDowney, CA, USA|33.940|-118.133|45\nElmhurst, NY, USA|40.736|-73.878|48\nCosta Mesa, CA, USA|33.641|-117.919|45\nMiami Gardens, FL, USA|25.942|-80.246|48\nNorth Peoria, IL, USA|40.718|-89.584|32\nFairfield, CA, USA|38.249|-122.040|45\nLansing, MI, USA|42.733|-84.556|35\nBushwick, NY, USA|40.694|-73.919|48\nGravesend, NY, USA|40.598|-73.965|48\nRochester, MN, USA|44.022|-92.470|32\nElgin, IL, USA|42.037|-88.281|32\nWest Jordan, UT, USA|40.610|-111.939|34\nInglewood, CA, USA|33.962|-118.353|45\nTuscaloosa, AL, USA|33.210|-87.569|32\nRichardson, TX, USA|32.948|-96.730|32\nLowell, MA, USA|42.633|-71.316|48\nEast Independence, MO, USA|39.096|-94.355|32\nGresham, OR, USA|45.498|-122.431|45\nAntioch, CA, USA|38.005|-121.806|45\nCambridge, MA, USA|42.375|-71.106|48\nHigh Point, NC, USA|35.956|-80.005|48\nManchester, NH, USA|42.996|-71.455|48\nTemecula, CA, USA|33.494|-117.148|45\nMurrieta, CA, USA|33.554|-117.214|45\nCentennial, CO, USA|39.579|-104.877|34\nRichmond, CA, USA|37.936|-122.348|45\nCorona, NY, USA|40.747|-73.860|48\nPueblo, CO, USA|38.254|-104.609|34\nPearland, TX, USA|29.564|-95.286|32\nWaterbury, CT, USA|41.558|-73.052|48\nGreeley, CO, USA|40.423|-104.709|34\nWest Covina, CA, USA|34.069|-117.939|45\nEnterprise, NV, USA|36.025|-115.242|45\nNorth Charleston, SC, USA|32.855|-79.975|48\nEverett, WA, USA|47.979|-122.202|45\nCollege Station, TX, USA|30.628|-96.334|32\nPompano Beach, FL, USA|26.238|-80.125|48\nSouth Fulton, GA, USA|33.593|-84.673|48\nNorwalk, CA, USA|33.902|-118.082|45\nBoulder, CO, USA|40.015|-105.271|34\nBroken Arrow, OK, USA|36.053|-95.791|32\nDaly City, CA, USA|37.706|-122.462|45\nSandy Springs, GA, USA|33.924|-84.379|48\nBurbank, CA, USA|34.181|-118.309|45\nGreen Bay, WI, USA|44.519|-88.020|32\nSanta Maria, CA, USA|34.953|-120.436|45\nUniversal City, CA, USA|34.139|-118.353|45\nWichita Falls, TX, USA|33.914|-98.493|32\nLakeland, FL, USA|28.039|-81.950|48\nClovis, CA, USA|36.825|-119.703|45\nLewisville, TX, USA|33.046|-96.994|32\nTyler, TX, USA|32.351|-95.301|32\nEl Cajon, CA, USA|32.795|-116.963|45\nSan Mateo, CA, USA|37.563|-122.326|45\nBrandon, FL, USA|27.938|-82.286|48\nRialto, CA, USA|34.106|-117.370|45\nDavenport, IA, USA|41.524|-90.578|32\nEdison, NJ, USA|40.519|-74.412|48\nHillsboro, OR, USA|45.523|-122.990|45\nLas Cruces, NM, USA|32.312|-106.778|34\nSouth Bend, IN, USA|41.683|-86.250|41\nAlbany, NY, USA|42.653|-73.756|48\nNew Bedford, MA, USA|41.635|-70.927|48\nVista, CA, USA|33.200|-117.243|45\nDavie, FL, USA|26.063|-80.233|48\nChinatown, CA, USA|37.797|-122.409|45\nRenton, WA, USA|47.483|-122.217|45\nRoanoke, VA, USA|37.271|-79.941|48\nCitrus Heights, CA, USA|38.707|-121.281|45\nBellingham, WA, USA|48.760|-122.488|45\nFolsom, CA, USA|38.678|-121.176|45\nDavis, CA, USA|38.545|-121.741|45\nSanta Cruz, CA, USA|36.974|-122.031|45\nOlympia, WA, USA|47.045|-122.902|45\nRoseville, MI, USA|42.497|-82.937|35\nEnfield, CT, USA|41.976|-72.592|48\nRoseville, MN, USA|45.006|-93.157|32"};})(typeof window!=="undefined"?window:globalThis);

/* Chart Design Station engine (cds) | ES5 | needs window.Astronomy (Astronomy Engine 2.x) */
(function (root) {
  'use strict';
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;

  function norm(x) { x = x % 360; return x < 0 ? x + 360 : x; }
  function sind(x) { return Math.sin(x * D2R); }
  function cosd(x) { return Math.cos(x * D2R); }
  function tand(x) { return Math.tan(x * D2R); }
  function atan2d(y, x) { return Math.atan2(y, x) * R2D; }
  function asind(x) { return Math.asin(Math.max(-1, Math.min(1, x))) * R2D; }
  function diff(a, b) { var d = norm(a - b); return d > 180 ? d - 360 : d; } /* signed a-b in (-180,180] */
  function mid(a, b) { return norm(b + diff(a, b) / 2); }

  function A() { return root.Astronomy; }

  var SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var ELEMENTS = ['fire', 'earth', 'air', 'water'];

  var POINTS = [
    { key: 'Sun', name: 'Sun', group: 'light' },
    { key: 'Moon', name: 'Moon', group: 'light' },
    { key: 'Mercury', name: 'Mercury', group: 'personal' },
    { key: 'Venus', name: 'Venus', group: 'personal' },
    { key: 'Mars', name: 'Mars', group: 'personal' },
    { key: 'Jupiter', name: 'Jupiter', group: 'social' },
    { key: 'Saturn', name: 'Saturn', group: 'social' },
    { key: 'Uranus', name: 'Uranus', group: 'outer' },
    { key: 'Neptune', name: 'Neptune', group: 'outer' },
    { key: 'Pluto', name: 'Pluto', group: 'outer' },
    { key: 'Chiron', name: 'Chiron', group: 'point', optional: true },
    { key: 'NNode', name: 'North Node', group: 'point' },
    { key: 'SNode', name: 'South Node', group: 'point', optional: true },
    { key: 'Lilith', name: 'Lilith (Mean Black Moon)', group: 'point', optional: true },
    { key: 'Fortune', name: 'Part of Fortune', group: 'point', optional: true },
    { key: 'Vertex', name: 'Vertex', group: 'point', optional: true },
    { key: 'Spirit', name: 'Part of Spirit', group: 'point', optional: true }
  ];

  var HOUSE_SYSTEMS = [
    { key: 'P', name: 'Placidus' }, { key: 'K', name: 'Koch' }, { key: 'W', name: 'Whole Sign' },
    { key: 'E', name: 'Equal' }, { key: 'O', name: 'Porphyry' }, { key: 'R', name: 'Regiomontanus' },
    { key: 'C', name: 'Campanus' }, { key: 'T', name: 'Topocentric' },
    { key: 'B', name: 'Alcabitius' }, { key: 'X', name: 'Meridian (axial)' }, { key: 'D', name: 'Equal from the Midheaven' }, { key: 'V', name: 'Vehlow (equal, Ascendant mid-house)' }
  ];

  /* Ayanamsa values at J2000.0 (degrees), carried forward with IAU 2006 general precession */
  var AYANAMSAS = [
    { key: 'lahiri', name: 'Lahiri (Chitrapaksha)', j2000: 23.857092 },
    { key: 'fagan', name: 'Fagan-Bradley', j2000: 24.740300 },
    { key: 'raman', name: 'Raman', j2000: 22.410791 },
    { key: 'krishnamurti', name: 'Krishnamurti (KP)', j2000: 23.760240 }
  ];

  var ASPECTS = [
    { key: 'conj', name: 'Conjunction', angle: 0, major: true, nature: 'neutral', orb: 8 },
    { key: 'opp', name: 'Opposition', angle: 180, major: true, nature: 'hard', orb: 8 },
    { key: 'tri', name: 'Trine', angle: 120, major: true, nature: 'soft', orb: 7 },
    { key: 'sq', name: 'Square', angle: 90, major: true, nature: 'hard', orb: 7 },
    { key: 'sex', name: 'Sextile', angle: 60, major: true, nature: 'soft', orb: 5 },
    { key: 'qx', name: 'Quincunx', angle: 150, major: false, nature: 'minor', orb: 3 },
    { key: 'ssq', name: 'Sesquiquadrate', angle: 135, major: false, nature: 'hard', orb: 2 },
    { key: 'semsq', name: 'Semisquare', angle: 45, major: false, nature: 'hard', orb: 2 },
    { key: 'ssx', name: 'Semisextile', angle: 30, major: false, nature: 'minor', orb: 2 },
    { key: 'qnt', name: 'Quintile', angle: 72, major: false, nature: 'minor', orb: 2 },
    { key: 'bqnt', name: 'Biquintile', angle: 144, major: false, nature: 'minor', orb: 2 }
  ];

  /* ---------- time ---------- */
  function jdFromDate(d) { return d.getTime() / 86400000 + 2440587.5; }
  function astroTime(ms) { return A().MakeTime(new Date(ms)); }
  function centuriesTT(t) { return t.tt / 36525; }

  /* Offset (minutes east of UTC) of an IANA zone at a UTC instant, using the browser time zone database */
  var fmtCache = {};
  function zoneOffsetMin(zone, ms) {
    var f = fmtCache[zone];
    if (!f) {
      f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
      fmtCache[zone] = f;
    }
    var parts = f.formatToParts(new Date(ms)), o = {}, i;
    for (i = 0; i < parts.length; i++) { o[parts[i].type] = parts[i].value; }
    var y = parseInt(o.year, 10);
    var asUTC = Date.UTC(y, parseInt(o.month, 10) - 1, parseInt(o.day, 10), parseInt(o.hour, 10) % 24, parseInt(o.minute, 10), parseInt(o.second, 10));
    if (y < 100) { var dd = new Date(asUTC); dd.setUTCFullYear(y); asUTC = dd.getTime(); }
    return Math.round((asUTC - Math.floor(ms / 1000) * 1000) / 60000);
  }

  function wallUTC(y, mo, d, h, mi) {
    var dt = new Date(Date.UTC(2000, mo - 1, d, h, mi));
    dt.setUTCFullYear(y);
    return dt.getTime();
  }

  /* Local wall time + zone -> UTC ms. Returns {ms, offsetMin, ambiguous, skipped} */
  function localToUTC(y, mo, d, h, mi, zone, manualOffsetMin) {
    var wall = wallUTC(y, mo, d, h, mi);
    if (typeof manualOffsetMin === 'number' && !isNaN(manualOffsetMin)) {
      return { ms: wall - manualOffsetMin * 60000, offsetMin: manualOffsetMin, ambiguous: false, skipped: false, manual: true };
    }
    var off1 = zoneOffsetMin(zone, wall - 12 * 3600000), off2 = zoneOffsetMin(zone, wall + 12 * 3600000);
    var c1 = wall - off1 * 60000, c2 = wall - off2 * 60000;
    var ok1 = zoneOffsetMin(zone, c1) === off1, ok2 = zoneOffsetMin(zone, c2) === off2;
    if (ok1 && ok2 && off1 !== off2) { return { ms: c1, offsetMin: off1, ambiguous: true, skipped: false, alt: { ms: c2, offsetMin: off2 } }; }
    if (ok1) { return { ms: c1, offsetMin: off1, ambiguous: false, skipped: false }; }
    if (ok2) { return { ms: c2, offsetMin: off2, ambiguous: false, skipped: false }; }
    var off = zoneOffsetMin(zone, wall);
    return { ms: wall - off * 60000, offsetMin: off, ambiguous: false, skipped: true };
  }

  /* ---------- positions ---------- */
  function obliquity(t) { return A().e_tilt(t).tobl; }

  function bodyLon(key, t) {
    var Ast = A();
    var v = Ast.GeoVector(Ast.Body[key], t, true);
    return Ast.Ecliptic(v).elon;
  }

  function trueNode(t) {
    var Ast = A();
    var s = Ast.GeoMoonState(t);
    var rot = Ast.Rotation_EQJ_ECT(t);
    var r = Ast.RotateVector(rot, new Ast.Vector(s.x, s.y, s.z, t));
    var v = Ast.RotateVector(rot, new Ast.Vector(s.vx, s.vy, s.vz, t));
    var hx = r.y * v.z - r.z * v.y, hy = r.z * v.x - r.x * v.z;
    return norm(atan2d(hx, -hy));
  }

  function meanNode(t) {
    var T = centuriesTT(t);
    return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441 - T * T * T * T / 60616000);
  }

  function meanLilith(t) {
    var T = centuriesTT(t);
    var apo = norm(83.3532465 + 4069.0137287 * T - 0.0103200 * T * T - T * T * T / 80053 + T * T * T * T / 18999000 + 180);
    /* project the apogee from the lunar orbit plane onto the ecliptic */
    var node = meanNode(t), u = apo - node, inc = 5.1453964;
    return norm(node + atan2d(cosd(inc) * sind(u), cosd(u)));
  }

  /* Chiron: optional table hook root.CDS_CHIRON = {start: jd, step: days, lon: [...]} */
  function chironLon(t) {
    var tb = root.CDS_CHIRON;
    if (!tb) { return null; }
    var jd = t.ut + 2451545.0;
    var x = (jd - tb.start) / tb.step, i = Math.floor(x);
    if (i < 1 || i > tb.lon.length - 3) { return null; }
    var f = x - i, p0 = tb.lon[i - 1], p1 = tb.lon[i], p2 = tb.lon[i + 1], p3 = tb.lon[i + 2];
    p0 = p1 + diff(p0, p1); p2 = p1 + diff(p2, p1); p3 = p2 + diff(p3, p2);
    var v = p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)));
    return norm(v);
  }

  function ayanamsa(key, t) {
    var a = null, i;
    for (i = 0; i < AYANAMSAS.length; i++) { if (AYANAMSAS[i].key === key) { a = AYANAMSAS[i]; } }
    if (!a) { return 0; }
    var T = centuriesTT(t);
    var p = (5028.796195 * T + 1.1054348 * T * T + 0.00007964 * T * T * T) / 3600;
    return a.j2000 + p;
  }

  /* ---------- angles and houses ---------- */
  function eclFromOA(oa, tanP, eps) {
    return norm(atan2d(sind(oa), cosd(oa) * cosd(eps) - tanP * sind(eps)));
  }
  function ascFromRAMC(ramc, lat, eps) { return eclFromOA(ramc + 90, tand(lat), eps); }
  function mcFromRAMC(ramc, eps) { return norm(atan2d(sind(ramc), cosd(ramc) * cosd(eps))); }
  function ramcFromMC(mc, eps) { return norm(atan2d(sind(mc) * cosd(eps), cosd(mc))); }
  function decl(lon, eps) { return asind(sind(eps) * sind(lon)); }

  function fixAboveHorizon(asc, x) {
    /* keep intermediate cusps in the correct half of the chart */
    return x;
  }

  function placidusCusp(ramc, lat, eps, frac, below) {
    var lon = norm(ramc + (below ? 180 - 90 * frac * 2 / 2 : 0)), i, ra = 0, ad;
    var base = below ? 180 : 0;
    lon = mcFromRAMC(ramc + (below ? (frac === 1 / 3 ? 150 : 120) : (frac === 1 / 3 ? 30 : 60)), eps);
    for (i = 0; i < 60; i++) {
      var dcl = decl(lon, eps);
      var x = tand(lat) * tand(dcl);
      if (Math.abs(x) > 1) { return null; }
      ad = asind(x);
      if (!below) { ra = ramc + frac * (90 + ad); }
      else { ra = ramc + 180 - frac * (90 - ad); }
      var nl = mcFromRAMC(ra, eps);
      if (Math.abs(diff(nl, lon)) < 1e-9) { lon = nl; break; }
      lon = nl;
    }
    return lon;
  }

  function houses(sys, ramc, lat, eps) {
    var mc = mcFromRAMC(ramc, eps), asc = ascFromRAMC(ramc, lat, eps);
    var c = new Array(13), i, note = null, used = sys;
    var tp = tand(lat);
    function opp() { c[4] = norm(c[10] + 180); c[5] = norm(c[11] + 180); c[6] = norm(c[12] + 180); c[7] = norm(c[1] + 180); c[8] = norm(c[2] + 180); c[9] = norm(c[3] + 180); }
    function porphyry() {
      var q1 = norm(asc - mc), q2 = norm(mc + 180 - asc);
      /* q1: arc from MC to ASC (houses 10-12), q2: arc from ASC to IC (houses 1-3) */
      c[1] = asc; c[10] = mc; c[4] = norm(mc + 180);
      c[11] = norm(mc + q1 / 3); c[12] = norm(mc + 2 * q1 / 3);
      c[2] = norm(asc + q2 / 3); c[3] = norm(asc + 2 * q2 / 3);
      c[7] = norm(asc + 180); c[5] = norm(c[11] + 180); c[6] = norm(c[12] + 180);
      c[8] = norm(c[2] + 180); c[9] = norm(c[3] + 180);
    }
    if (sys === 'W') {
      var s0 = Math.floor(asc / 30) * 30;
      for (i = 1; i <= 12; i++) { c[i] = norm(s0 + (i - 1) * 30); }
    } else if (sys === 'E') {
      for (i = 1; i <= 12; i++) { c[i] = norm(asc + (i - 1) * 30); }
    } else if (sys === 'V') {
      for (i = 1; i <= 12; i++) { c[i] = norm(asc - 15 + (i - 1) * 30); }
    } else if (sys === 'D') {
      for (i = 1; i <= 12; i++) { c[i] = norm(mc + (i - 10) * 30); }
    } else if (sys === 'X') {
      for (i = 1; i <= 12; i++) { c[i] = mcFromRAMC(ramc + (i - 10) * 30, eps); }
    } else if (sys === 'B') {
      var bx = -tp * tand(decl(asc, eps));
      if (Math.abs(bx) > 1 || Math.abs(lat) > 66) { porphyry(); used = 'O'; note = 'Alcabitius cannot be drawn at this latitude, so Porphyry is shown.'; }
      else {
        var sda = Math.acos(bx) * R2D, sna = 180 - sda;
        c[1] = asc; c[10] = mc;
        c[11] = mcFromRAMC(ramc + sda / 3, eps); c[12] = mcFromRAMC(ramc + 2 * sda / 3, eps);
        c[2] = mcFromRAMC(ramc + 180 - 2 * sna / 3, eps); c[3] = mcFromRAMC(ramc + 180 - sna / 3, eps);
        c[4] = norm(mc + 180); opp();
      }
    } else if (sys === 'O') {
      porphyry();
    } else if (sys === 'R' || sys === 'T') {
      var f1 = sys === 'R' ? sind(30) : 1 / 3, f2 = sys === 'R' ? sind(60) : 2 / 3;
      c[1] = asc; c[10] = mc;
      c[11] = eclFromOA(ramc + 30, tp * f1, eps);
      c[12] = eclFromOA(ramc + 60, tp * f2, eps);
      c[2] = eclFromOA(ramc + 120, tp * f2, eps);
      c[3] = eclFromOA(ramc + 150, tp * f1, eps);
      c[4] = norm(mc + 180); opp();
    } else if (sys === 'C') {
      c[1] = asc; c[10] = mc;
      var offs = { 11: 30, 12: 60, 2: 120, 3: 150 }, k;
      for (k in offs) {
        if (offs.hasOwnProperty(k)) {
          var h = offs[k];
          var H = atan2d(sind(h) * cosd(lat), cosd(h));
          /* pole of the house circle */
          var tanPole = tand(lat) * sind(h) / Math.sqrt(1 - Math.pow(cosd(lat) * sind(h), 2)) * 1;
          var sinP = sind(lat) * sind(h);
          var P = asind(sinP);
          c[k] = eclFromOA(ramc + H, tand(P), eps);
        }
      }
      c[4] = norm(mc + 180); opp();
    } else if (sys === 'P') {
      var a11 = placidusCusp(ramc, lat, eps, 1 / 3, false), a12 = placidusCusp(ramc, lat, eps, 2 / 3, false);
      var a2 = placidusCusp(ramc, lat, eps, 2 / 3, true), a3 = placidusCusp(ramc, lat, eps, 1 / 3, true);
      if (a11 === null || a12 === null || a2 === null || a3 === null) { porphyry(); used = 'O'; note = 'Placidus cannot be drawn at this latitude, so Porphyry is shown.'; }
      else { c[1] = asc; c[10] = mc; c[11] = a11; c[12] = a12; c[2] = a2; c[3] = a3; c[4] = norm(mc + 180); opp(); }
    } else if (sys === 'K') {
      var dmc = decl(mc, eps), xx = tp * tand(dmc);
      if (Math.abs(xx) > 1 || Math.abs(lat) > 66) { porphyry(); used = 'O'; note = 'Koch cannot be drawn at this latitude, so Porphyry is shown.'; }
      else {
        var dsa = 90 + asind(xx);
        c[1] = asc; c[10] = mc;
        c[11] = ascFromRAMC(ramc - 2 * dsa / 3, lat, eps);
        c[12] = ascFromRAMC(ramc - dsa / 3, lat, eps);
        c[2] = ascFromRAMC(ramc + dsa / 3, lat, eps);
        c[3] = ascFromRAMC(ramc + 2 * dsa / 3, lat, eps);
        c[4] = norm(mc + 180); opp();
      }
    }
    return { cusps: c, asc: asc, mc: mc, system: used, note: note };
  }

  function vertex(ramc, lat, eps) {
    if (Math.abs(lat) < 1e-6) { lat = 1e-6; }
    return eclFromOA(ramc - 90, tand(90 - lat), eps);
  }

  /* ---------- chart ---------- */
  function signOf(lon) { return Math.floor(norm(lon) / 30); }
  function fmtDeg(lon) {
    var l = norm(lon), s = Math.floor(l / 30), within = l - s * 30;
    var dg = Math.floor(within), mn = Math.floor((within - dg) * 60 + 1e-7);
    if (mn === 60) { mn = 0; dg += 1; }
    return { sign: s, deg: dg, min: mn, signName: SIGNS[s], text: dg + '°' + (mn < 10 ? '0' : '') + mn + '′ ' + SIGNS[s] };
  }

  function houseOf(lon, cusps) {
    var i;
    for (i = 1; i <= 12; i++) {
      var a = cusps[i], b = cusps[i === 12 ? 1 : i + 1];
      var span = norm(b - a), x = norm(lon - a);
      if (x < span) { return i; }
    }
    return 1;
  }

  /* opts: {ms, lat, lon, houseSystem, zodiac:'tropical'|'sidereal', ayanamsa, nodeType:'true'|'mean'} */
  function calcChart(opts) {
    var t = astroTime(opts.ms);
    var eps = obliquity(t);
    var gst = A().SiderealTime(t);
    var ramc = norm(gst * 15 + opts.lon);
    var hs = houses(opts.houseSystem || 'P', ramc, opts.lat, eps);
    var ay = opts.zodiac === 'sidereal' ? ayanamsa(opts.ayanamsa || 'lahiri', t) : 0;
    var pts = {}, i, key, lonv, sp;
    var tA = astroTime(opts.ms - 43200000), tB = astroTime(opts.ms + 43200000);
    var planets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    for (i = 0; i < planets.length; i++) {
      key = planets[i];
      lonv = bodyLon(key, t);
      sp = diff(bodyLon(key, tB), bodyLon(key, tA));
      pts[key] = { lon: lonv, speed: sp };
    }
    var nn = opts.nodeType === 'mean' ? meanNode(t) : trueNode(t);
    var nnA = opts.nodeType === 'mean' ? meanNode(tA) : trueNode(tA), nnB = opts.nodeType === 'mean' ? meanNode(tB) : trueNode(tB);
    pts.NNode = { lon: nn, speed: diff(nnB, nnA) };
    pts.SNode = { lon: norm(nn + 180), speed: pts.NNode.speed };
    pts.Lilith = { lon: meanLilith(t), speed: 0.111 };
    var ch = chironLon(t);
    if (ch !== null) { var chA = chironLon(tA), chB = chironLon(tB); pts.Chiron = { lon: ch, speed: (chA !== null && chB !== null) ? diff(chB, chA) : 0.02 }; }
    if (root.CDS_AST) { var ak = root.CDS_AST.keys, ai; for (ai = 0; ai < ak.length; ai++) { var al = root.CDS_AST.lon(ak[ai], t); if (al !== null) { var aA = root.CDS_AST.lon(ak[ai], tA), aB = root.CDS_AST.lon(ak[ai], tB); pts[ak[ai]] = { lon: al, speed: (aA !== null && aB !== null) ? diff(aB, aA) : 0 }; } } }
    var sunAbove = norm(pts.Sun.lon - hs.asc) > 180; /* sun in houses 7-12 */
    var dayChart = sunAbove;
    pts.Fortune = { lon: dayChart ? norm(hs.asc + pts.Moon.lon - pts.Sun.lon) : norm(hs.asc + pts.Sun.lon - pts.Moon.lon), speed: 0 };
    pts.Spirit = { lon: norm(2 * hs.asc - pts.Fortune.lon), speed: 0 };
    pts.Vertex = { lon: vertex(ramc, opts.lat, eps), speed: 0 };
    pts.ASC = { lon: hs.asc, speed: 0 };
    pts.MC = { lon: hs.mc, speed: 0 };
    pts.DSC = { lon: norm(hs.asc + 180), speed: 0 };
    pts.IC = { lon: norm(hs.mc + 180), speed: 0 };
    var cusps = hs.cusps.slice();
    if (ay) {
      for (key in pts) { if (pts.hasOwnProperty(key)) { pts[key].lon = norm(pts[key].lon - ay); } }
      for (i = 1; i <= 12; i++) { cusps[i] = norm(cusps[i] - ay); }
      if (hs.system === 'W') {
        var s0 = Math.floor(pts.ASC.lon / 30) * 30;
        for (i = 1; i <= 12; i++) { cusps[i] = norm(s0 + (i - 1) * 30); }
      }
    }
    for (key in pts) {
      if (pts.hasOwnProperty(key)) {
        pts[key].house = houseOf(pts[key].lon, cusps);
        pts[key].retro = pts[key].speed < 0 && ['Sun', 'Moon', 'ASC', 'MC', 'DSC', 'IC', 'Fortune', 'Vertex', 'Lilith'].indexOf(key) < 0;
      }
    }
    return {
      ms: opts.ms, lat: opts.lat, lon: opts.lon, ramc: ramc, eps: eps, jd: t.ut + 2451545.0,
      points: pts, cusps: cusps, houseSystem: hs.system, requestedHouseSystem: opts.houseSystem || 'P', houseNote: hs.note,
      ayanamsa: ay, zodiac: opts.zodiac || 'tropical', dayChart: dayChart, hasHouses: opts.noHouses ? false : true
    };
  }

  /* ---------- derived charts ---------- */
  var YEAR = 365.2421897;

  function progressed(natal, targetMs, opts) {
    var ageDays = (targetMs - natal.ms) / 86400000;
    var progMs = natal.ms + (ageDays / YEAR) * 86400000;
    var c = calcChart(copy(opts, { ms: progMs }));
    /* progressed angles by solar arc on the MC */
    var arc = diff(c.points.Sun.lon, natal.points.Sun.lon);
    var mcTrop = norm(natal.points.MC.lon + natal.ayanamsa + arc);
    var ramc = ramcFromMC(mcTrop, natal.eps);
    var hs = houses(opts.houseSystem || 'P', ramc, natal.lat, natal.eps);
    var ay = c.ayanamsa, i, k;
    c.cusps = hs.cusps.slice();
    for (i = 1; i <= 12; i++) { c.cusps[i] = norm(c.cusps[i] - ay); }
    c.points.ASC.lon = norm(hs.asc - ay); c.points.MC.lon = norm(hs.mc - ay);
    c.points.DSC.lon = norm(c.points.ASC.lon + 180); c.points.IC.lon = norm(c.points.MC.lon + 180);
    for (k in c.points) { if (c.points.hasOwnProperty(k)) { c.points[k].house = houseOf(c.points[k].lon, natal.cusps); } }
    c.progressedDateMs = progMs; c.arc = arc;
    return c;
  }

  function solarArc(natal, targetMs, opts) {
    var ageDays = (targetMs - natal.ms) / 86400000;
    var progMs = natal.ms + (ageDays / YEAR) * 86400000;
    var t = astroTime(progMs);
    var ay = natal.ayanamsa ? ayanamsa(opts.ayanamsa || 'lahiri', t) : 0;
    var arc = diff(norm(bodyLon('Sun', t) - ay), natal.points.Sun.lon);
    var c = cloneChart(natal), k, i;
    for (k in c.points) { if (c.points.hasOwnProperty(k)) { c.points[k].lon = norm(c.points[k].lon + arc); c.points[k].speed = 0; c.points[k].retro = false; c.points[k].house = houseOf(c.points[k].lon, natal.cusps); } }
    for (i = 1; i <= 12; i++) { c.cusps[i] = norm(c.cusps[i] + arc); }
    c.arc = arc; c.ms = targetMs;
    return c;
  }

  function composite(a, b, opts) {
    var c = cloneChart(a), k, i;
    for (k in c.points) {
      if (c.points.hasOwnProperty(k) && b.points[k]) {
        c.points[k].lon = mid(a.points[k].lon, b.points[k].lon); c.points[k].speed = 0; c.points[k].retro = false;
      }
    }
    var mc = mid(a.points.MC.lon, b.points.MC.lon);
    var eps = (a.eps + b.eps) / 2, lat = (a.lat + b.lat) / 2;
    var ay = a.ayanamsa;
    var ramc = ramcFromMC(norm(mc + ay), eps);
    var hs = houses(opts.houseSystem || 'P', ramc, lat, eps);
    c.cusps = hs.cusps.slice();
    for (i = 1; i <= 12; i++) { c.cusps[i] = norm(c.cusps[i] - ay); }
    c.points.MC.lon = norm(hs.mc - ay); c.points.ASC.lon = norm(hs.asc - ay);
    c.points.DSC.lon = norm(c.points.ASC.lon + 180); c.points.IC.lon = norm(c.points.MC.lon + 180);
    for (k in c.points) { if (c.points.hasOwnProperty(k)) { c.points[k].house = houseOf(c.points[k].lon, c.cusps); } }
    c.houseSystem = hs.system; c.houseNote = hs.note;
    return c;
  }

  function davison(a, b, opts) {
    var ms = (a.ms + b.ms) / 2;
    var lat = (a.lat + b.lat) / 2;
    var lon = mid(a.lon + 180, b.lon + 180) - 180;
    if (lon <= -180) { lon += 360; }
    return calcChart(copy(opts, { ms: ms, lat: lat, lon: lon }));
  }

  function solarReturn(natal, year, opts) {
    var Ast = A();
    var trop = norm(natal.points.Sun.lon + natal.ayanamsa);
    var nd = new Date(natal.ms);
    var start = new Date(Date.UTC(2000, nd.getUTCMonth(), nd.getUTCDate()) - 5 * 86400000);
    start.setUTCFullYear(year);
    if (nd.getUTCMonth() === 0 && nd.getUTCDate() < 6) { start.setUTCFullYear(year - 1); }
    var found = Ast.SearchSunLongitude(trop, start, 12);
    if (!found) { return null; }
    var ms = found.date.getTime();
    /* refine to the sidereal Sun if needed */
    if (natal.ayanamsa) {
      var i;
      for (i = 0; i < 4; i++) {
        var t = astroTime(ms);
        var cur = norm(bodyLon('Sun', t) - ayanamsa(opts.ayanamsa || 'lahiri', t));
        ms += diff(natal.points.Sun.lon, cur) / 0.98565 * 86400000;
      }
    }
    return calcChart(copy(opts, { ms: ms }));
  }

  function moonLonAt(ms, opts, siderealKey) {
    var t = astroTime(ms), l = bodyLon('Moon', t);
    if (siderealKey) { l = norm(l - ayanamsa(siderealKey, t)); }
    return l;
  }

  function lunarReturn(natal, afterMs, opts) {
    var target = natal.points.Moon.lon, sk = natal.ayanamsa ? (opts.ayanamsa || 'lahiri') : null;
    var ms = afterMs, step = 0.5 * 86400000, prev = diff(moonLonAt(ms, opts, sk), target), i, cur;
    for (i = 0; i < 80; i++) {
      cur = diff(moonLonAt(ms + step, opts, sk), target);
      if (prev < 0 && cur >= 0 && Math.abs(cur - prev) < 90) { break; }
      prev = cur; ms += step;
    }
    var lo = ms, hi = ms + step;
    for (i = 0; i < 50; i++) {
      var m = (lo + hi) / 2;
      if (diff(moonLonAt(m, opts, sk), target) < 0) { lo = m; } else { hi = m; }
    }
    return calcChart(copy(opts, { ms: (lo + hi) / 2 }));
  }

  /* ---------- aspects ---------- */
  function aspectOrb(asp, k1, k2, scale) {
    var o = asp.orb;
    if (asp.major && (k1 === 'Sun' || k1 === 'Moon' || k2 === 'Sun' || k2 === 'Moon')) { o += 2; }
    if (['NNode', 'SNode', 'Lilith', 'Fortune', 'Spirit', 'Vertex', 'Chiron', 'Ceres', 'Pallas', 'Juno', 'Vesta', 'Eris'].indexOf(k1) >= 0 || ['NNode', 'SNode', 'Lilith', 'Fortune', 'Spirit', 'Vertex', 'Chiron', 'Ceres', 'Pallas', 'Juno', 'Vesta', 'Eris'].indexOf(k2) >= 0) { o = Math.min(o, asp.major ? 4 : 1.5); }
    return o * (scale || 1);
  }

  function findAspects(pA, pB, keysA, keysB, settings) {
    var out = [], i, j, n, same = pA === pB;
    var allowed = settings.aspects, scale = settings.orbScale || 1;
    for (i = 0; i < keysA.length; i++) {
      for (j = same ? i + 1 : 0; j < keysB.length; j++) {
        var k1 = keysA[i], k2 = keysB[j];
        if (!pA[k1] || !pB[k2]) { continue; }
        if (same && ((k1 === 'NNode' && k2 === 'SNode') || (k1 === 'SNode' && k2 === 'NNode') || (k1 === 'ASC' && k2 === 'DSC') || (k1 === 'MC' && k2 === 'IC'))) { continue; }
        var sep = Math.abs(diff(pA[k1].lon, pB[k2].lon));
        for (n = 0; n < ASPECTS.length; n++) {
          var asp = ASPECTS[n];
          if (allowed.indexOf(asp.key) < 0) { continue; }
          var orb = Math.abs(sep - asp.angle), lim = aspectOrb(asp, k1, k2, scale);
          if (orb <= lim) {
            var applying = null;
            var s1 = pA[k1].speed || 0, s2 = pB[k2].speed || 0;
            if (s1 || s2) {
              var dt = 0.01, sepNext = Math.abs(diff(pA[k1].lon + s1 * dt, pB[k2].lon + s2 * dt));
              applying = Math.abs(sepNext - asp.angle) < orb;
            }
            out.push({ a: k1, b: k2, type: asp.key, name: asp.name, angle: asp.angle, nature: asp.nature, orb: orb, applying: applying });
            break;
          }
        }
      }
    }
    out.sort(function (x, y) { return x.orb - y.orb; });
    return out;
  }

  /* ---------- helpers ---------- */
  function copy(o, extra) { var r = {}, k; for (k in o) { if (o.hasOwnProperty(k)) { r[k] = o[k]; } } for (k in extra) { if (extra.hasOwnProperty(k)) { r[k] = extra[k]; } } return r; }
  function cloneChart(c) { return JSON.parse(JSON.stringify(c)); }

  root.CDS_ENGINE = {
    SIGNS: SIGNS, ELEMENTS: ELEMENTS, POINTS: POINTS, HOUSE_SYSTEMS: HOUSE_SYSTEMS, AYANAMSAS: AYANAMSAS, ASPECTS: ASPECTS,
    norm: norm, diff: diff, mid: mid, fmtDeg: fmtDeg, signOf: signOf, houseOf: houseOf,
    localToUTC: localToUTC, zoneOffsetMin: zoneOffsetMin, calcChart: calcChart, progressed: progressed, solarArc: solarArc,
    composite: composite, davison: davison, solarReturn: solarReturn, lunarReturn: lunarReturn, findAspects: findAspects,
    houses: houses, ascFromRAMC: ascFromRAMC, mcFromRAMC: mcFromRAMC, ayanamsa: ayanamsa, YEAR: YEAR, copy: copy,
    bodyLon: bodyLon, astroTime: astroTime, cloneChart: cloneChart, chironLon: chironLon
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* Chart Design Station renderer (cds) | ES5 | builds SVG strings for wheels and aspect grids */
(function (root) {
  'use strict';
  var E = root.CDS_ENGINE, G = function () { return root.CDS_GLYPHS || {}; };
  var D2R = Math.PI / 180;

  var THEMES = {
    astrolabe: {
      name: 'Astrolabe', bg: '#F4EFE4', ink: '#16302A', soft: '#6B6150', rule: '#B9A780', ruleSoft: '#D9CCAE',
      bandFill: { fire: 'rgba(164,85,43,0.16)', earth: 'rgba(47,93,70,0.15)', air: 'rgba(78,63,122,0.14)', water: 'rgba(14,96,88,0.15)' },
      signInk: { fire: '#A4552B', earth: '#2F5D46', air: '#4E3F7A', water: '#0E6058' },
      group: { light: '#8C6A2B', personal: '#4E3F7A', social: '#2F5D46', outer: '#0E6058', point: '#5B4A3A', angle: '#16302A' },
      outerGroup: { light: '#A4552B', personal: '#A4552B', social: '#A4552B', outer: '#A4552B', point: '#A4552B', angle: '#A4552B' },
      asp: { hard: '#A4552B', soft: '#0E6058', minor: '#4E3F7A', neutral: '#8C6A2B' },
      dash: { hard: '', soft: '', minor: '5 4', neutral: '' },
      head: "'Cinzel', 'Trajan Pro', Georgia, serif", num: "'EB Garamond', Garamond, Georgia, serif",
      compass: true, arrows: true, centerFill: 'rgba(255,252,244,0.75)', planetsFill: 'rgba(255,252,244,0.35)', lineW: 1
    },
    classic: {
      name: 'Classic', bg: '#FFFFFF', ink: '#222222', soft: '#6A6A6A', rule: '#9A9A9A', ruleSoft: '#D4D4D4',
      bandFill: { fire: '#FBE4DF', earth: '#E2F0DE', air: '#FFF3D6', water: '#DCEAF8' },
      signInk: { fire: '#C8322A', earth: '#2E7D32', air: '#B07800', water: '#1E63B5' },
      group: { light: '#C77700', personal: '#7A3EA0', social: '#2E7D32', outer: '#1E63B5', point: '#555555', angle: '#222222' },
      outerGroup: { light: '#B23A2E', personal: '#B23A2E', social: '#B23A2E', outer: '#B23A2E', point: '#B23A2E', angle: '#B23A2E' },
      asp: { hard: '#D0342C', soft: '#2B63C6', minor: '#3A9B48', neutral: '#C77700' },
      dash: { hard: '', soft: '', minor: '4 3', neutral: '' },
      head: "Arial, 'Helvetica Neue', Helvetica, sans-serif", num: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
      compass: false, arrows: false, centerFill: '#FFFFFF', planetsFill: '#FFFFFF', lineW: 1
    },
    modern: {
      name: 'Modern', bg: '#FAFAF7', ink: '#1C1C1E', soft: '#77777A', rule: '#BDBDBB', ruleSoft: '#E2E2DE',
      bandFill: { fire: 'rgba(0,0,0,0)', earth: 'rgba(0,0,0,0)', air: 'rgba(0,0,0,0)', water: 'rgba(0,0,0,0)' },
      signInk: { fire: '#1C1C1E', earth: '#1C1C1E', air: '#1C1C1E', water: '#1C1C1E' },
      dot: { fire: '#C2643A', earth: '#4F7A5A', air: '#6E5FA6', water: '#2E8A80' },
      group: { light: '#1C1C1E', personal: '#1C1C1E', social: '#1C1C1E', outer: '#1C1C1E', point: '#55555A', angle: '#1C1C1E' },
      outerGroup: { light: '#0E6058', personal: '#0E6058', social: '#0E6058', outer: '#0E6058', point: '#0E6058', angle: '#0E6058' },
      asp: { hard: '#1C1C1E', soft: '#2E8A80', minor: '#9A9A9E', neutral: '#6E5FA6' },
      dash: { hard: '', soft: '', minor: '3 4', neutral: '' },
      head: "'Jost', 'Avenir Next', 'Helvetica Neue', Arial, sans-serif", num: "'Jost', 'Avenir Next', 'Helvetica Neue', Arial, sans-serif",
      compass: false, arrows: false, centerFill: 'rgba(0,0,0,0)', planetsFill: 'rgba(0,0,0,0)', lineW: 0.8, thin: true
    },
    starlight: {
      name: 'Starlight', bg: '#141A33', ink: '#F3E9C6', soft: '#C9BF9E', rule: '#6F7AB0', ruleSoft: '#38447A',
      bandFill: { fire: 'rgba(255,138,101,0.16)', earth: 'rgba(120,200,150,0.14)', air: 'rgba(245,214,138,0.14)', water: 'rgba(120,180,255,0.16)' },
      signInk: { fire: '#FFB39A', earth: '#A9E3B5', air: '#F5D68A', water: '#9FD3FF' },
      group: { light: '#F5D68A', personal: '#E9C9FF', social: '#A9E3B5', outer: '#9FD3FF', point: '#C9BF9E', angle: '#F3E9C6' },
      outerGroup: { light: '#E8C36A', personal: '#E8C36A', social: '#E8C36A', outer: '#E8C36A', point: '#E8C36A', angle: '#E8C36A' },
      asp: { hard: '#FF8A65', soft: '#6AD8CF', minor: '#B9A6FF', neutral: '#F5D68A' },
      dash: { hard: '', soft: '', minor: '4 3', neutral: '' },
      head: "'Cinzel', 'Trajan Pro', Georgia, serif", num: "'EB Garamond', Garamond, Georgia, serif",
      compass: false, arrows: false, centerFill: 'rgba(20,26,51,0.85)', planetsFill: 'rgba(28,36,71,0.6)', lineW: 1
    },
    pastel: {
      name: 'Soft pastel', bg: '#FFFDFB', ink: '#4B3B5C', soft: '#8A7B98', rule: '#C9B8D3', ruleSoft: '#EFE6F2',
      bandFill: { fire: '#FFE1D8', earth: '#DFF0D6', air: '#EBE4FF', water: '#D6ECF8' },
      signInk: { fire: '#D0705A', earth: '#5E9A52', air: '#8A6FD1', water: '#4F93BF' },
      group: { light: '#D0705A', personal: '#8A6FD1', social: '#5E9A52', outer: '#4F93BF', point: '#8A7B98', angle: '#4B3B5C' },
      outerGroup: { light: '#B46FB5', personal: '#B46FB5', social: '#B46FB5', outer: '#B46FB5', point: '#B46FB5', angle: '#B46FB5' },
      asp: { hard: '#E88A7D', soft: '#7CB7D9', minor: '#B9A6E0', neutral: '#D9A86C' },
      dash: { hard: '', soft: '', minor: '4 3', neutral: '' },
      head: "'Fraunces', Georgia, serif", num: "'Lora', Georgia, serif",
      compass: false, arrows: false, centerFill: '#FFFDFB', planetsFill: '#FFFFFF', lineW: 1
    },
    colorwheel: {
      name: 'Color wheel', bg: '#FFFFFF', ink: '#141414', soft: '#555555', rule: '#2A2A2A', ruleSoft: '#C8C8C8', pal: 'wheel',
      bandFill: { fire: '#FBE4DF', earth: '#E2F0DE', air: '#FFF3D6', water: '#DCEAF8' },
      signInk: { fire: '#C8322A', earth: '#2E7D32', air: '#B07800', water: '#1E63B5' },
      group: { light: '#141414', personal: '#141414', social: '#141414', outer: '#141414', point: '#555555', angle: '#141414' },
      outerGroup: { light: '#8A1C7C', personal: '#8A1C7C', social: '#8A1C7C', outer: '#8A1C7C', point: '#8A1C7C', angle: '#8A1C7C' },
      asp: { hard: '#D0221B', soft: '#1F45C9', minor: '#1E8E3E', neutral: '#B07800' }, third: '#0B7A75',
      dash: { hard: '', soft: '', minor: '2 4', neutral: '' },
      head: "Arial, 'Helvetica Neue', Helvetica, sans-serif", num: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
      compass: false, arrows: false, centerFill: '#FFFFFF', planetsFill: '#FFFFFF', lineW: 1.15
    },
    manuscript: {
      name: 'Manuscript', bg: '#F3E6C8', ink: '#3B2417', soft: '#74563D', rule: '#8B5E34', ruleSoft: '#D3BA8C',
      bandFill: { fire: 'rgba(155,44,31,0.16)', earth: 'rgba(75,90,42,0.16)', air: 'rgba(190,140,30,0.18)', water: 'rgba(36,80,107,0.16)' },
      signInk: { fire: '#9B2C1F', earth: '#4B5A2A', air: '#80590B', water: '#24506B' },
      group: { light: '#9B2C1F', personal: '#3B2417', social: '#3B2417', outer: '#74563D', point: '#74563D', angle: '#3B2417' },
      outerGroup: { light: '#24506B', personal: '#24506B', social: '#24506B', outer: '#24506B', point: '#24506B', angle: '#24506B' },
      asp: { hard: '#9B2C1F', soft: '#24506B', minor: '#80590B', neutral: '#3B2417' }, third: '#4B5A2A',
      dash: { hard: '', soft: '', minor: '4 4', neutral: '' },
      head: "'Cinzel', 'Trajan Pro', Georgia, serif", num: "'EB Garamond', Garamond, Georgia, serif",
      compass: false, arrows: true, centerFill: 'rgba(255,248,228,0.6)', planetsFill: 'rgba(255,248,228,0.35)', lineW: 1.1
    },
    jewel: {
      name: 'Emerald and brass', bg: '#0B3B36', ink: '#F4E7C3', soft: '#D2C49C', rule: '#B9975C', ruleSoft: '#2F665D',
      bandFill: { fire: 'rgba(242,140,105,0.2)', earth: 'rgba(170,205,120,0.18)', air: 'rgba(200,165,240,0.2)', water: 'rgba(110,205,205,0.2)' },
      signInk: { fire: '#F5AE94', earth: '#C2DC9B', air: '#DCC5F5', water: '#9BE0DC' },
      group: { light: '#F0C75E', personal: '#F4E7C3', social: '#C2DC9B', outer: '#9BE0DC', point: '#D2C49C', angle: '#F4E7C3' },
      outerGroup: { light: '#F0C75E', personal: '#F0C75E', social: '#F0C75E', outer: '#F0C75E', point: '#F0C75E', angle: '#F0C75E' },
      asp: { hard: '#F59A78', soft: '#8FDAD6', minor: '#CDB2EE', neutral: '#F0C75E' }, third: '#DCC5F5',
      dash: { hard: '', soft: '', minor: '4 3', neutral: '' },
      head: "'Cinzel', 'Trajan Pro', Georgia, serif", num: "'EB Garamond', Garamond, Georgia, serif",
      compass: true, arrows: true, centerFill: 'rgba(6,42,38,0.7)', planetsFill: 'rgba(16,76,69,0.5)', lineW: 1
    },
    print: {
      name: 'Print', bg: '#FFFFFF', ink: '#000000', soft: '#333333', rule: '#000000', ruleSoft: '#8A8A8A',
      bandFill: { fire: '#FFFFFF', earth: '#FFFFFF', air: '#FFFFFF', water: '#FFFFFF' },
      signInk: { fire: '#000000', earth: '#000000', air: '#000000', water: '#000000' },
      group: { light: '#000000', personal: '#000000', social: '#000000', outer: '#000000', point: '#000000', angle: '#000000' },
      outerGroup: { light: '#000000', personal: '#000000', social: '#000000', outer: '#000000', point: '#000000', angle: '#000000' },
      asp: { hard: '#000000', soft: '#000000', minor: '#000000', neutral: '#000000' },
      dash: { hard: '', soft: '7 4', minor: '1.5 3.5', neutral: '' },
      head: "'EB Garamond', Garamond, Georgia, serif", num: "'EB Garamond', Garamond, Georgia, serif",
      compass: false, arrows: true, centerFill: '#FFFFFF', planetsFill: '#FFFFFF', lineW: 1.25
    }
  };

  var GROUP_OF = { Sun: 'light', Moon: 'light', Mercury: 'personal', Venus: 'personal', Mars: 'personal', Jupiter: 'social', Saturn: 'social', Uranus: 'outer', Neptune: 'outer', Pluto: 'outer', Chiron: 'point', Ceres: 'point', Pallas: 'point', Juno: 'point', Vesta: 'point', Eris: 'point', NNode: 'point', SNode: 'point', Lilith: 'point', Fortune: 'point', Spirit: 'point', Vertex: 'point', ASC: 'angle', MC: 'angle', DSC: 'angle', IC: 'angle' };
  var LABEL = { ASC: 'AC', MC: 'MC', DSC: 'DC', IC: 'IC', Vertex: 'Vx', Spirit: 'Sp' };
  var SIGN_KEYS = E.SIGNS;
  var ELEM = ['fire', 'earth', 'air', 'water'];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* glyph as filled path, centered at x,y, size in px */
  function glyph(key, x, y, size, color, extra) {
    if (LABEL[key]) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(size * 0.62) + '" text-anchor="middle" dominant-baseline="central" fill="' + color + '" font-weight="600"' + (extra || '') + '>' + LABEL[key] + '</text>';
    }
    var d = G()[key];
    if (!d) { return ''; }
    var s = size / 100;
    return '<path transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (Math.round(s * 10000) / 10000) + ')" d="' + d + '" fill="' + color + '"' + (extra || '') + '/>';
  }

  function polar(cx, cy, r, a) { return { x: cx + r * Math.cos(a * D2R), y: cy - r * Math.sin(a * D2R) }; }

  /* spread labels so they do not collide; items: [{lon}] -> sets .disp */
  function spread(items) {
    var n = items.length, i, it, tot = 0;
    if (!n) { return; }
    items.sort(function (a, b) { return a.lon - b.lon; });
    for (i = 0; i < n; i++) { tot += 2 * items[i].halfA; }
    var shrink = tot > 350 ? 350 / tot : 1;
    /* start the sequence after the widest empty gap so the order can be unwrapped */
    var best = -1, at = 0;
    for (i = 0; i < n; i++) { var g = E.norm(items[(i + 1) % n].lon - items[i].lon); if (n === 1) { g = 360; } if (g > best) { best = g; at = (i + 1) % n; } }
    var seq = [], base = items[at].lon;
    for (i = 0; i < n; i++) { var itm = items[(at + i) % n]; itm.x = base + E.norm(itm.lon - base); seq.push(itm); }
    for (it = 0; it < 600; it++) {
      var moved = false;
      for (i = 0; i < n - 1; i++) {
        var need = (seq[i].halfA + seq[i + 1].halfA) * shrink, gap = seq[i + 1].x - seq[i].x;
        if (gap < need - 0.01) { var push = (need - gap) / 2; seq[i].x -= push; seq[i + 1].x += push; moved = true; }
      }
      if (n > 1) {
        var needW = (seq[n - 1].halfA + seq[0].halfA) * shrink, gapW = seq[0].x + 360 - seq[n - 1].x;
        if (gapW < needW - 0.01) { var pw = (needW - gapW) / 2; seq[n - 1].x -= pw; seq[0].x += pw; moved = true; }
      }
      if (!moved) { break; }
    }
    for (i = 0; i < n; i++) { seq[i].disp = E.norm(seq[i].x); }
  }

  function aspectSymbol(type, x, y, s, color) {
    var w = Math.max(1, s * 0.09), o = '', h = s / 2;
    var st = ' fill="none" stroke="' + color + '" stroke-width="' + f1(w) + '" stroke-linecap="round" stroke-linejoin="round"';
    function L(x1, y1, x2, y2) { return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '"' + st + '/>'; }
    function T(t) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(s * 0.55) + '" text-anchor="middle" dominant-baseline="central" fill="' + color + '" font-weight="600">' + t + '</text>'; }
    if (type === 'conj') { o += '<circle cx="' + f1(x - s * 0.1) + '" cy="' + f1(y + s * 0.12) + '" r="' + f1(s * 0.2) + '"' + st + '/>' + L(x + s * 0.04, y - s * 0.03, x + s * 0.3, y - s * 0.32); }
    else if (type === 'opp') { o += '<circle cx="' + f1(x - s * 0.22) + '" cy="' + f1(y + s * 0.22) + '" r="' + f1(s * 0.13) + '"' + st + '/><circle cx="' + f1(x + s * 0.22) + '" cy="' + f1(y - s * 0.22) + '" r="' + f1(s * 0.13) + '"' + st + '/>' + L(x - s * 0.12, y + s * 0.12, x + s * 0.12, y - s * 0.12); }
    else if (type === 'tri') { o += '<path d="M' + f1(x) + ' ' + f1(y - h * 0.78) + 'L' + f1(x + h * 0.78) + ' ' + f1(y + h * 0.55) + 'L' + f1(x - h * 0.78) + ' ' + f1(y + h * 0.55) + 'Z"' + st + '/>'; }
    else if (type === 'sq') { o += '<rect x="' + f1(x - h * 0.62) + '" y="' + f1(y - h * 0.62) + '" width="' + f1(h * 1.24) + '" height="' + f1(h * 1.24) + '"' + st + '/>'; }
    else if (type === 'sex') { o += L(x - h * 0.75, y, x + h * 0.75, y) + L(x - h * 0.38, y - h * 0.65, x + h * 0.38, y + h * 0.65) + L(x - h * 0.38, y + h * 0.65, x + h * 0.38, y - h * 0.65); }
    else if (type === 'qx') { o += L(x - h * 0.6, y + h * 0.65, x + h * 0.6, y + h * 0.65) + L(x - h * 0.55, y + h * 0.65, x, y - h * 0.7) + L(x + h * 0.55, y + h * 0.65, x, y - h * 0.7); }
    else if (type === 'ssx') { o += L(x - h * 0.6, y - h * 0.65, x + h * 0.6, y - h * 0.65) + L(x - h * 0.55, y - h * 0.65, x, y + h * 0.7) + L(x + h * 0.55, y - h * 0.65, x, y + h * 0.7); }
    else if (type === 'semsq') { o += L(x - h * 0.65, y + h * 0.55, x + h * 0.65, y + h * 0.55) + L(x - h * 0.65, y + h * 0.55, x + h * 0.55, y - h * 0.65); }
    else if (type === 'ssq') { o += L(x - h * 0.65, y + h * 0.55, x + h * 0.65, y + h * 0.55) + L(x - h * 0.65, y + h * 0.55, x + h * 0.55, y - h * 0.65) + '<rect x="' + f1(x - h * 0.1) + '" y="' + f1(y - h * 0.15) + '" width="' + f1(h * 0.55) + '" height="' + f1(h * 0.55) + '"' + st + '/>'; }
    else if (type === 'qnt') { o += T('Q'); }
    else if (type === 'bqnt') { o += T('bQ'); }
    return o;
  }

  /* ---------- wheel ---------- */
  /* model: {inner, outer?, innerKeys, outerKeys, aspects, hasHouses, info:{tl:[],tr:[],bl:[],br:[]}, emptyNote}
     opts: {theme, showAspects, showDegrees, showHouseNums, showDetails, elementTint} */
  function wheel(model, opts) {
    var T = THEMES[opts.theme] || THEMES.astrolabe;
    if (model.graphic) { return graphic(model, opts); }
    var cx = 500, cy = 500, bi = !!model.outer, tri = !!model.third, pal = signColors(T, opts);
    var zOut = 432, zIn = 376, tickIn = 364;
    var houseOut = tri ? 200 : bi ? 190 : 232, rA = tri ? 178 : bi ? 166 : 204, sep = tri ? 316 : 280, sep2 = 256;
    var inner = model.inner, hasH = model.hasHouses && inner.hasHouses !== false;
    var asc = hasH ? inner.points.ASC.lon : 0;
    /* equal: every house is drawn the same size and the signs stretch to fit */
    var equal = opts.layout === 'houses' && hasH, base = !hasH || opts.orient === 'aries' ? 0 : opts.orient === 'mc' ? inner.points.MC.lon - 270 : asc;
    function scr(lon) {
      if (!equal) { return E.norm(lon - base); }
      var h = E.houseOf(lon, inner.cusps), c0 = inner.cusps[h], c1 = inner.cusps[h === 12 ? 1 : h + 1];
      return E.norm((h - 1) * 30 + E.norm(lon - c0) / (E.norm(c1 - c0) || 30) * 30);
    }
    function ang(lon) { return 180 + scr(lon); }
    function P(r, lon) { return polar(cx, cy, r, ang(lon)); }
    function PR(r, a) { return polar(cx, cy, r, 180 + a); }
    var o = [], i, p, q, k;
    var lw = T.lineW;

    var bd = opts.brand && (opts.brand.name || opts.brand.logo) ? opts.brand : null, H = bd ? 1084 : 1000;
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ' + H + '" width="1000" height="' + H + '" font-family="' + esc(T.num) + '">');
    o.push('<rect x="0" y="0" width="1000" height="' + H + '" fill="' + T.bg + '"/>');
    /* practitioner branding: a footer strip below the wheel */
    if (bd) {
      var bc = bd.color || T.ink, tx = 26;
      o.push('<rect x="26" y="1004" width="948" height="' + (bd.color ? 3 : 1.2) + '" fill="' + esc(bc) + '"/>');
      if (bd.logo) { o.push('<image href="' + bd.logo + '" x="26" y="1016" width="58" height="58" preserveAspectRatio="xMinYMid meet"/>'); tx = 98; }
      if (bd.name) { o.push('<text x="' + tx + '" y="' + (bd.tag ? 1042 : 1052) + '" font-size="20" font-weight="700" fill="' + esc(bc) + '" font-family="' + esc(T.head) + '">' + esc('Prepared by ' + bd.name) + '</text>'); }
      if (bd.tag) { o.push('<text x="' + tx + '" y="1066" font-size="15" fill="' + T.soft + '">' + esc(bd.tag) + '</text>'); }
    }

    /* compass ring (astrolabe) */
    if (T.compass) {
      o.push('<circle cx="500" cy="500" r="452" fill="none" stroke="' + T.rule + '" stroke-width="' + f1(1.6 * lw) + '"/>');
      o.push('<circle cx="500" cy="500" r="458" fill="none" stroke="' + T.ruleSoft + '" stroke-width="' + f1(0.8 * lw) + '"/>');
      for (i = 0; i < 360; i++) {
        var len = i % 10 === 0 ? 14 : (i % 5 === 0 ? 9 : 5);
        p = equal ? PR(452, i) : P(452, i); q = equal ? PR(452 - len, i) : P(452 - len, i);
        o.push('<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + T.rule + '" stroke-width="' + (i % 10 === 0 ? f1(1.1 * lw) : f1(0.6 * lw)) + '"/>');
      }
    }

    /* zodiac band */
    o.push('<circle cx="500" cy="500" r="' + zOut + '" fill="' + (T.planetsFill) + '" stroke="' + T.rule + '" stroke-width="' + f1(1.4 * lw) + '"/>');
    /* houses in color, drawn under everything else */
    if (hasH && opts.houseTint && opts.houseTint !== 'none') {
      var hb = baseColors(opts.zodiacColor === 'painter' ? 'painter' : 'wheel', T), hd = lum(T.bg) < 0.22;
      for (i = 1; i <= 12; i++) { o.push('<path d="' + sector(cx, cy, zIn, houseOut, ang(inner.cusps[i]), ang(inner.cusps[i === 12 ? 1 : i + 1])) + '" fill="' + (opts.houseTint === 'angular' ? MODAL[(i - 1) % 3] : hb[i - 1]) + '" fill-opacity="' + (hd ? 0.2 : 0.11) + '"/>'); }
    }
    var tint = opts.elementTint, plainInk = T === THEMES.modern || T === THEMES.print;
    if (equal) {
      for (i = 1; i <= 12; i++) {
        var cz = E.fmtDeg(inner.cusps[i]), at = (i - 1) * 30, nz = E.signOf(inner.cusps[i === 12 ? 1 : i + 1]), gap = (nz - cz.sign + 12) % 12, ki, ci = tint ? pal.ink[cz.sign] : (plainInk ? T.ink : T.signInk[ELEM[cz.sign % 4]]);
        o.push('<path d="' + sector(cx, cy, zOut, zIn, 180 + at - 9.5, 180 + at + 9.5) + '" fill="' + (tint ? pal.fill[cz.sign] : 'none') + '" stroke="' + T.rule + '" stroke-width="' + f1(0.8 * lw) + '"/>');
        var c0 = PR((zOut + zIn) / 2, at), c1 = PR((zOut + zIn) / 2, at - 5.9), c2 = PR((zOut + zIn) / 2, at + 5.9), flip = Math.cos(at * D2R) < -0.01;
        o.push(glyph(SIGN_KEYS[cz.sign], c0.x, c0.y, 27, ci));
        o.push('<text x="' + f1(c1.x) + '" y="' + f1(c1.y) + '" font-size="17" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="' + (tint ? ci : T.ink) + '">' + cz.deg + '\u00b0</text><text x="' + f1(c2.x) + '" y="' + f1(c2.y) + '" font-size="13" text-anchor="middle" dominant-baseline="central" fill="' + (tint ? ci : T.soft) + '">' + pad2(cz.min) + '\u2032</text>');
        for (ki = 1; ki < gap; ki++) { var iz = (cz.sign + ki) % 12, ip = PR((zOut + zIn) / 2, at + 9.5 + 11 * ki / gap); o.push(glyph(SIGN_KEYS[iz], ip.x, ip.y, 17, tint ? pal.text[iz] : T.soft)); }
      }
    } else {
      for (i = 0; i < 12; i++) {
        var el = ELEM[i % 4];
        o.push('<path d="' + sector(cx, cy, zOut, zIn, ang(i * 30), ang(i * 30) + 30) + '" fill="' + (tint ? pal.fill[i] : 'rgba(0,0,0,0)') + '" stroke="' + T.rule + '" stroke-width="' + f1(0.9 * lw) + '"/>');
        var gp = P((zOut + zIn) / 2, i * 30 + 15);
        o.push(glyph(SIGN_KEYS[i], gp.x, gp.y, 30, tint ? pal.ink[i] : (plainInk ? T.ink : T.signInk[el])));
        if (T.dot && tint && (!opts.zodiacColor || opts.zodiacColor === 'element') && !opts.zodiacDeep) { var dp = P(zOut - 8, i * 30 + 15); o.push('<circle cx="' + f1(dp.x) + '" cy="' + f1(dp.y) + '" r="2.6" fill="' + T.dot[el] + '"/>'); }
      }
    }
    o.push('<circle cx="500" cy="500" r="' + zIn + '" fill="none" stroke="' + T.rule + '" stroke-width="' + f1(1.2 * lw) + '"/>');
    /* degree ticks inside the band */
    for (i = 0; i < 360 && !equal; i++) {
      var tl = i % 10 === 0 ? 11 : (i % 5 === 0 ? 7 : 4);
      p = P(zIn, i); q = P(zIn - tl, i);
      o.push('<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + T.ruleSoft + '" stroke-width="' + f1(0.7 * lw) + '"/>');
    }

    /* inner structure */
    if (tri) { o.push('<circle cx="500" cy="500" r="' + sep2 + '" fill="none" stroke="' + T.rule + '" stroke-width="' + f1(0.9 * lw) + '"/>'); }
    if (bi) { o.push('<circle cx="500" cy="500" r="' + sep + '" fill="none" stroke="' + T.ruleSoft + '" stroke-width="' + f1(1 * lw) + '"/>'); }
    o.push('<circle cx="500" cy="500" r="' + houseOut + '" fill="' + T.centerFill + '" stroke="' + T.rule + '" stroke-width="' + f1(1.1 * lw) + '"/>');
    o.push('<circle cx="500" cy="500" r="' + rA + '" fill="none" stroke="' + T.rule + '" stroke-width="' + f1(1 * lw) + '"/>');

    /* house cusps */
    if (hasH) {
      var cusps = inner.cusps;
      for (i = 1; i <= 12; i++) {
        var angular = i === 1 || i === 4 || i === 7 || i === 10;
        if (angular && Math.abs(E.diff(cusps[i], inner.points[i === 1 ? 'ASC' : i === 4 ? 'IC' : i === 7 ? 'DSC' : 'MC'].lon)) < 0.05) { continue; }
        p = P(rA, cusps[i]); q = P(zIn, cusps[i]);
        o.push('<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + T.ruleSoft + '" stroke-width="' + f1(0.9 * lw) + '"/>');
      }
      if (opts.showHouseNums) {
        for (i = 1; i <= 12; i++) {
          var nx = cusps[i === 12 ? 1 : i + 1], span = E.norm(nx - cusps[i]);
          p = equal ? PR((houseOut + rA) / 2, (i - 1) * 30 + 15) : P((houseOut + rA) / 2, cusps[i] + span / 2);
          o.push('<text x="' + f1(p.x) + '" y="' + f1(p.y) + '" font-size="15" text-anchor="middle" dominant-baseline="central" fill="' + T.soft + '" font-family="' + esc(T.head) + '">' + i + '</text>');
        }
      }
    }

    /* aspect lines */
    if (opts.showAspects && model.aspects) {
      var list = model.aspects.map(function (x) { return { s: x, src: bi ? model.outer.points : inner.points }; }), marks = [];
      if (tri && model.aspects3) { list = list.concat(model.aspects3.map(function (x) { return { s: x, src: model.third.points }; })); list.sort(function (x, y) { return x.s.orb - y.s.orb; }); }
      for (i = list.length - 1; i >= 0; i--) {
        var as = list[i].s, src = list[i].src;
        var pa = src[as.a], pb = inner.points[as.b];
        if (!pa || !pb) { continue; }
        p = P(rA, pa.lon); q = P(rA, pb.lon);
        var col = aspInk(as, T, opts);
        var maxo = 8;
        var op = Math.max(0.35, 1 - as.orb / maxo * 0.75);
        var wdt = (as.type === 'conj' ? 0 : (['opp', 'sq', 'tri', 'sex'].indexOf(as.type) >= 0 ? 1.5 : 1)) * (T.thin ? 0.85 : 1) * (T === THEMES.print ? 1.2 : 1) * (opts.aspectWeight || 1);
        if (as.type === 'conj') { continue; }
        o.push('<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + col + '" stroke-width="' + f1(wdt) + '" stroke-opacity="' + f1(op) + '"' + (T.dash[as.nature] ? ' stroke-dasharray="' + T.dash[as.nature] + '"' : '') + ' stroke-linecap="round"/>');
        if (opts.aspectGlyphs) { var mxx = (p.x + q.x) / 2, myy = (p.y + q.y) / 2, tt = 0, mk, hit; for (mk = 0; mk < 6; mk++) { hit = marks.some(function (m) { return Math.abs(m[0] - mxx) < 17 && Math.abs(m[1] - myy) < 17; }); if (!hit) { break; } tt = (mk % 2 ? -1 : 1) * (0.1 + 0.07 * Math.floor(mk / 2)); mxx = p.x + (q.x - p.x) * (0.5 + tt); myy = p.y + (q.y - p.y) * (0.5 + tt); } marks.push([mxx, myy, as.type, col]); }
      }
      for (i = 0; i < marks.length; i++) { o.push('<circle cx="' + f1(marks[i][0]) + '" cy="' + f1(marks[i][1]) + '" r="9.5" fill="' + T.bg + '"/>' + aspectSymbol(marks[i][2], marks[i][0], marks[i][1], 16, marks[i][3])); }
    }

    /* angles */
    if (hasH) {
      var angs = [['ASC', 1], ['MC', 10], ['DSC', 7], ['IC', 4]];
      for (i = 0; i < angs.length; i++) {
        var key = angs[i][0], lon = inner.points[key].lon;
        p = P(rA, lon); q = P(equal ? zIn : zOut, lon);
        o.push('<line x1="' + f1(p.x) + '" y1="' + f1(p.y) + '" x2="' + f1(q.x) + '" y2="' + f1(q.y) + '" stroke="' + T.ink + '" stroke-width="' + f1(2.2 * lw) + '"/>');
        var tipR = T.compass ? 470 : 452, baseR = T.compass ? 456 : 438;
        if (T.arrows && (key === 'ASC' || key === 'MC')) {
          var tip = P(tipR, lon), b1 = P(baseR, lon - 1.6), b2 = P(baseR, lon + 1.6), sh = P(zOut, lon), sh2 = P(baseR, lon);
          o.push('<line x1="' + f1(sh.x) + '" y1="' + f1(sh.y) + '" x2="' + f1(sh2.x) + '" y2="' + f1(sh2.y) + '" stroke="' + T.ink + '" stroke-width="' + f1(2.2 * lw) + '"/>');
          o.push('<path d="M' + f1(tip.x) + ' ' + f1(tip.y) + 'L' + f1(b1.x) + ' ' + f1(b1.y) + 'L' + f1(b2.x) + ' ' + f1(b2.y) + 'Z" fill="' + T.ink + '"/>');
        } else if (T.arrows) {
          var sh3 = P(zOut, lon), sh4 = P(baseR, lon);
          o.push('<line x1="' + f1(sh3.x) + '" y1="' + f1(sh3.y) + '" x2="' + f1(sh4.x) + '" y2="' + f1(sh4.y) + '" stroke="' + T.ink + '" stroke-width="' + f1(1.6 * lw) + '"/>');
        }
        var dg = E.fmtDeg(lon), degTxt = dg.deg + '\u00b0' + pad2(dg.min) + '\u2032';
        var ff = ' font-family="' + esc(T.head) + '"';
        if (Math.abs(Math.sin(ang(lon) * D2R)) < 0.06) {
          var xx = Math.cos(ang(lon) * D2R) < 0 ? 27 : 973, yy = P(zOut, lon).y;
          o.push('<text x="' + xx + '" y="' + f1(yy - 18) + '" text-anchor="middle" font-size="17" font-weight="700" fill="' + T.ink + '"' + ff + '>' + LABEL[key] + '</text>');
          o.push('<text x="' + xx + '" y="' + f1(yy + 30) + '" text-anchor="middle" font-size="14" fill="' + T.ink + '">' + degTxt + '</text>');
        } else {
          var lr = T.compass ? 485 : (T.arrows ? 466 : 452);
          var lp = P(lr, lon), ca = Math.cos(ang(lon) * D2R), sa = Math.sin(ang(lon) * D2R);
          var anchor = ca > 0.35 ? 'start' : (ca < -0.35 ? 'end' : 'middle');
          var dy = sa > 0.35 ? -6 : (sa < -0.35 ? 16 : 0), wEst = 70, lx = lp.x;
          if (anchor === 'start' && lx + wEst > 992) { lx = 992; anchor = 'end'; }
          if (anchor === 'end' && lx - wEst < 8) { lx = 8; anchor = 'start'; }
          if (anchor === 'middle') { lx = Math.max(8 + wEst / 2, Math.min(992 - wEst / 2, lx)); }
          o.push('<text x="' + f1(lx) + '" y="' + f1(Math.max(18, Math.min(990, lp.y + dy))) + '" text-anchor="' + anchor + '" fill="' + T.ink + '"' + ff + '><tspan font-size="17" font-weight="700">' + LABEL[key] + '</tspan><tspan font-size="14" dx="5" font-family="' + esc(T.num) + '">' + degTxt + '</tspan></text>');
        }
      }
    }

    /* planets: each label stack adapts to its angle so text never runs into its neighbours */
    function ring(chart, keys, rStart, gSize, isOuter, compact) {
      var items = [], j, e;
      for (j = 0; j < keys.length; j++) {
        var kk = keys[j];
        if (!chart.points[kk]) { continue; }
        if ((kk === 'ASC' || kk === 'MC' || kk === 'DSC' || kk === 'IC') && !isOuter) { continue; }
        items.push({ key: kk, lon: scr(chart.points[kk].lon), tl: chart.points[kk].lon, pt: chart.points[kk] });
      }
      function layout(it, angDeg) {
        var a = (180 + angDeg) * D2R, c = Math.abs(Math.cos(a)), sn = Math.abs(Math.sin(a));
        var dg = E.fmtDeg(it.tl), els = [], rx = it.pt.retro;
        els.push({ kind: 'g', w: gSize, h: gSize });
        if (opts.showDegrees) {
          if (compact === 'mini') {
            els.push({ kind: 't', text: dg.deg + '\u00b0', fs: 13, w: ((dg.deg > 9 ? 2.5 : 1.6) + (rx ? 1.3 : 0)) * 13 * 0.55, h: 11 });
          } else if (compact) {
            var txt = dg.deg + '\u00b0' + pad2(dg.min) + '\u2032';
            els.push({ kind: 't', text: txt, fs: 14, w: (txt.length - 0.8 + (rx ? 1.4 : 0)) * 14 * 0.55, h: 12 });
          } else {
            var t1 = dg.deg + '\u00b0';
            els.push({ kind: 'd', text: t1, fs: 17, w: (t1.length - 0.4) * 17 * 0.56, h: 14 });
            els.push({ kind: 's', w: 15, h: 15 });
            var t2 = pad2(dg.min) + '\u2032';
            els.push({ kind: 'm', text: t2, fs: 13, w: (t2.length - 0.4 + (rx ? 1.4 : 0)) * 13 * 0.56, h: 11 });
          }
        }
        var r = rStart, maxT = 0, k2;
        for (k2 = 0; k2 < els.length; k2++) {
          var el = els[k2], rad = el.w / 2 * c + el.h / 2 * sn, tan = el.w / 2 * sn + el.h / 2 * c;
          if (k2 === 0) { r -= rad; } else { r -= els[k2 - 1].rad + rad + (k2 === 1 ? 5 : 3); }
          el.rad = rad; el.r = r;
          if (tan / r > maxT) { maxT = tan / r; }
        }
        it.els = els; it.dg = dg; it.halfA = maxT * 180 / Math.PI + 0.7;
      }
      for (j = 0; j < items.length; j++) { layout(items[j], items[j].lon); }
      spread(items);
      for (j = 0; j < items.length; j++) { layout(items[j], items[j].disp); }
      for (j = 0; j < items.length; j++) {
        var itx = items[j], grp = GROUP_OF[itx.key] || 'point';
        var color = isOuter === 3 ? thirdInk(T) : isOuter ? T.outerGroup[grp] : planetInk(itx.key, T, opts, itx.dg.sign, pal);
        var tickR = rStart + 12;
        var t0 = PR(tickR, itx.lon), t1 = PR(tickR - 9, itx.lon);
        o.push('<line x1="' + f1(t0.x) + '" y1="' + f1(t0.y) + '" x2="' + f1(t1.x) + '" y2="' + f1(t1.y) + '" stroke="' + color + '" stroke-width="' + f1(1.6 * lw) + '"/>');
        var g = itx.els[0];
        if (Math.abs(E.diff(itx.disp, itx.lon)) > 0.8) {
          var l2 = PR(g.r + g.rad + 1, itx.disp);
          o.push('<line x1="' + f1(t1.x) + '" y1="' + f1(t1.y) + '" x2="' + f1(l2.x) + '" y2="' + f1(l2.y) + '" stroke="' + color + '" stroke-width="0.7" stroke-opacity="0.6"/>');
        }
        for (e = 0; e < itx.els.length; e++) {
          var el2 = itx.els[e], pp = PR(el2.r, itx.disp);
          if (el2.kind === 'g') { o.push(glyph(itx.key, pp.x, pp.y, LABEL[itx.key] ? gSize * 1.05 : gSize, color)); }
          else if (el2.kind === 's') { o.push(glyph(SIGN_KEYS[itx.dg.sign], pp.x, pp.y, 15, tint ? pal.text[itx.dg.sign] : (T !== THEMES.modern ? T.signInk[ELEM[itx.dg.sign % 4]] : T.soft))); }
          else {
            var bold = el2.kind === 'd' || el2.kind === 't';
            o.push('<text x="' + f1(pp.x) + '" y="' + f1(pp.y) + '" font-size="' + el2.fs + '" text-anchor="middle" dominant-baseline="central" fill="' + (bold ? T.ink : T.soft) + '"' + (bold ? ' font-weight="600"' : '') + '>' + el2.text + ((el2.kind === 'm' || el2.kind === 't') && itx.pt.retro ? '<tspan fill="' + T.asp.hard + '" font-style="italic" font-weight="700" dx="1">R</tspan>' : '') + '</text>');
          }
        }
        if (!opts.showDegrees && itx.pt.retro) {
          var r0 = PR(g.r - g.rad - 8, itx.disp);
          o.push('<text x="' + f1(r0.x) + '" y="' + f1(r0.y) + '" font-size="12" text-anchor="middle" dominant-baseline="central" fill="' + T.asp.hard + '" font-style="italic" font-weight="700">R</text>');
        }
        var a0p = PR(rA, itx.lon);
        o.push('<circle cx="' + f1(a0p.x) + '" cy="' + f1(a0p.y) + '" r="2.4" fill="' + color + '"/>');
      }
    }
    if (tri) {
      ring(model.third, model.thirdKeys, zIn - 12, 21, 3, 'mini');
      ring(model.outer, model.outerKeys, sep - 12, 21, true, 'mini');
      ring(inner, model.innerKeys, sep2 - 10, 21, false, 'mini');
    } else if (bi) {
      ring(model.outer, model.outerKeys, zIn - 12, 25, true, true);
      ring(inner, model.innerKeys, sep - 10, 24, false, true);
    } else {
      ring(inner, model.innerKeys, zIn - 12, 30, false, false);
    }

    /* empty-state note */
    if (model.centerNote) {
      o.push('<text x="500" y="492" font-size="20" text-anchor="middle" fill="' + T.soft + '" font-family="' + esc(T.head) + '">' + esc(model.centerNote[0]) + '</text>');
      if (model.centerNote[1]) { o.push('<text x="500" y="520" font-size="15" text-anchor="middle" fill="' + T.soft + '">' + esc(model.centerNote[1]) + '</text>'); }
    }

    /* corner details */
    if (opts.showDetails && model.info) {
      var info = model.info;
      function block(lines, x, y, anchor, up) {
        var j2, yy = y;
        if (up) { yy = y - (lines.length - 1) * 21; }
        for (j2 = 0; j2 < lines.length; j2++) {
          var ln = lines[j2], big = j2 === 0 && ln.big;
          o.push('<text x="' + x + '" y="' + yy + '" text-anchor="' + anchor + '" font-size="' + (big ? 22 : 15) + '" fill="' + (big ? T.ink : T.soft) + '"' + (big ? ' font-family="' + esc(T.head) + '" font-weight="700"' : '') + '>' + esc(ln.t) + '</text>');
          yy += big ? 25 : 20;
        }
      }
      if (info.tl) { block(info.tl, 26, 38, 'start', false); }
      if (info.tr) { block(info.tr, 974, 38, 'end', false); }
      if (info.bl) { block(info.bl, 26, 976, 'start', true); }
      if (info.br) { block(info.br, 974, 976, 'end', true); }
    }
    o.push('</svg>');
    return o.join('');
  }

  /* ---------- aspect grid ---------- */
  function grid(model, opts) {
    var T = THEMES[opts.theme] || THEMES.astrolabe;
    var bi = !!model.outer, cell = 40, i, j, o = [];
    var rows = model.innerKeys.slice(), cols = bi ? model.outerKeys.slice() : model.innerKeys.slice();
    if (model.hasHouses) {
      if (rows.indexOf('ASC') < 0) { rows.push('ASC'); rows.push('MC'); }
      if (!bi && cols.indexOf('ASC') < 0) { cols.push('ASC'); cols.push('MC'); }
    }
    var lookup = {};
    for (i = 0; i < model.aspects.length; i++) { var a = model.aspects[i]; lookup[a.a + '|' + a.b] = a; if (!bi) { lookup[a.b + '|' + a.a] = a; } }
    var W, H, ox = 48, oy = 48;
    if (bi) { W = ox + cols.length * cell + 10; H = oy + rows.length * cell + 10; }
    else { W = ox + rows.length * cell + 10; H = rows.length * cell + 10; }
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" font-family="' + esc(T.num) + '">');
    o.push('<rect width="' + W + '" height="' + H + '" fill="' + T.bg + '"/>');
    function head(key, x, y, outer) {
      var grp = GROUP_OF[key] || 'point';
      return glyph(key, x, y, LABEL[key] ? 22 : 20, outer === 3 || (outer && opts.third) ? thirdInk(T) : outer ? T.outerGroup[grp] : T.group[grp]);
    }
    function aspCell(x, y, a) {
      if (!a) { return ''; }
      var col = aspInk(a, T, opts), s = '';
      s += aspectSymbol(a.type, x + cell / 2, y + cell / 2 - 4, 19, col);
      var om = Math.round(a.orb * 60), od = Math.floor(om / 60), mm = om % 60;
      s += '<text x="' + (x + cell / 2) + '" y="' + (y + cell - 5) + '" font-size="9.5" text-anchor="middle" fill="' + T.soft + '">' + od + '°' + pad2(mm) + (a.applying === true ? 'a' : (a.applying === false ? 's' : '')) + '</text>';
      return s;
    }
    if (bi) {
      for (j = 0; j < cols.length; j++) { o.push(head(cols[j], ox + j * cell + cell / 2, oy / 2, true)); }
      for (i = 0; i < rows.length; i++) {
        o.push(head(rows[i], ox / 2, oy + i * cell + cell / 2, false));
        for (j = 0; j < cols.length; j++) {
          var x = ox + j * cell, y = oy + i * cell;
          o.push('<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="none" stroke="' + T.ruleSoft + '" stroke-width="0.8"/>');
          o.push(aspCell(x, y, lookup[cols[j] + '|' + rows[i]]));
        }
      }
    } else {
      for (i = 0; i < rows.length; i++) {
        var yy = i * cell;
        o.push(head(rows[i], ox + i * cell + cell / 2, yy + cell / 2, false));
        for (j = 0; j < i; j++) {
          var xx = ox + j * cell;
          o.push('<rect x="' + xx + '" y="' + yy + '" width="' + cell + '" height="' + cell + '" fill="none" stroke="' + T.ruleSoft + '" stroke-width="0.8"/>');
          o.push(aspCell(xx, yy, lookup[rows[i] + '|' + rows[j]]));
        }
        o.push('<rect x="' + (ox + i * cell) + '" y="' + yy + '" width="' + cell + '" height="' + cell + '" fill="none" stroke="' + T.rule + '" stroke-width="1"/>');
      }
    }
    o.push('</svg>');
    return o.join('');
  }

  function glyphSVG(key, size, color) {
    if (LABEL[key]) { return '<span class="cds-gl-txt">' + LABEL[key] + '</span>'; }
    return '<svg class="cds-gl" viewBox="-55 -55 110 110" width="' + size + '" height="' + size + '" aria-hidden="true"><path d="' + (G()[key] || '') + '" fill="' + (color || 'currentColor') + '"/></svg>';
  }

  /* ---------- color systems (v1.7): zodiac color wheels, planet and aspect colors ---------- */
  function hx(c) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ''), n = m ? parseInt(m[1], 16) : 0; return [n >> 16, (n >> 8) & 255, n & 255]; }
  function toHex(a) { var s = '#', i; for (i = 0; i < 3; i++) { var v = Math.max(0, Math.min(255, Math.round(a[i]))); s += (v < 16 ? '0' : '') + v.toString(16); } return s; }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return toHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  function lum(c) { var a = hx(c), i; for (i = 0; i < 3; i++) { a[i] /= 255; a[i] = a[i] <= 0.03928 ? a[i] / 12.92 : Math.pow((a[i] + 0.055) / 1.055, 2.4); } return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function readable(c, bg, min) { var to = lum(bg) < 0.22 ? '#FFFFFF' : '#000000', t = 0, o = c; while (contrast(o, bg) < (min || 4) && t < 1) { t += 0.08; o = mix(c, to, t); } return o; }
  function hue(h, s, l) { var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2, k = Math.floor(h / 60) % 6, r = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][k]; return toHex([(r[0] + m) * 255, (r[1] + m) * 255, (r[2] + m) * 255]); }
  var PALETTES = { element: 'Elements', wheel: 'Color wheel', painter: 'Painter\'s wheel', modality: 'Modalities', own: 'My own colors' };
  var PAINTER = ['#E3262B', '#EE5A24', '#F58B1F', '#F9B41B', '#F7E22A', '#B5D334', '#3FA648', '#1C9AA8', '#2456C4', '#4A35B0', '#7E2CA0', '#B2206A'];
  var MODAL = ['#D2452F', '#2F6FB3', '#4E9A51'];
  var OWN_ELEM = { fire: '#D2452F', earth: '#4E8A3A', air: '#D9A520', water: '#2F6FB3' };
  function baseColors(pal, T, own) {
    var o = [], i;
    for (i = 0; i < 12; i++) { o.push(pal === 'wheel' ? hue(i * 30, 0.82, 0.55) : pal === 'painter' ? PAINTER[i] : pal === 'modality' ? MODAL[i % 3] : pal === 'own' ? ((own || {})[ELEM[i % 4]] || OWN_ELEM[ELEM[i % 4]]) : T.signInk[ELEM[i % 4]]); }
    return o;
  }
  function signColors(T, opts) {
    var pal = PALETTES[opts.zodiacColor] ? opts.zodiacColor : 'element', deep = !!opts.zodiacDeep, base = baseColors(pal, T, opts.elemColors), dark = lum(T.bg) < 0.22, r = { base: base, fill: [], ink: [], text: [] }, i;
    for (i = 0; i < 12; i++) {
      var el = ELEM[i % 4], soft = mix(base[i], T.bg, dark ? 0.6 : 0.68);
      if (pal === 'element' && !deep) { r.fill.push(T.bandFill[el]); r.ink.push(T.signInk[el]); r.text.push(T.signInk[el]); }
      else { r.fill.push(deep ? base[i] : soft); r.ink.push(deep ? (contrast('#FFFFFF', base[i]) > contrast('#1A1A1A', base[i]) * 0.72 ? '#FFFFFF' : '#1A1A1A') : readable(base[i], soft, 4.2)); r.text.push(readable(base[i], T.bg, 3.6)); }
    }
    return r;
  }
  var PLANET_INK = { Sun: '#C98A00', Moon: '#64749A', Earth: '#3F7D4E', Mercury: '#C0661A', Venus: '#2E8B57', Mars: '#C62828', Jupiter: '#6A3FB5', Saturn: '#55504A', Uranus: '#0091A8', Neptune: '#1E63B5', Pluto: '#7B1E3A' };
  function planetInk(key, T, opts, sg, pal) {
    if (opts.planetColor === 'own') { return readable(PLANET_INK[key] || T.group[GROUP_OF[key] || 'point'], T.bg, 3.6); }
    if (opts.planetColor === 'sign') { return pal.text[sg]; }
    if (opts.planetColor === 'single') { return T.ink; }
    return T.group[GROUP_OF[key] || 'point'];
  }
  var ASPECT_INK = { conj: '#B98500', opp: '#B3261E', sq: '#E2572B', tri: '#1E63B5', sex: '#178F7C', qx: '#7B3FA0', ssq: '#B07A00', semsq: '#B07A00', ssx: '#7C8300', qnt: '#C73A85', bqnt: '#C73A85' };
  function aspInk(as, T, opts) {
    if (opts.aspectColor === 'each') { return readable(ASPECT_INK[as.type] || T.ink, T.bg, 3); }
    if (opts.aspectColor === 'single') { return T.soft; }
    return T.asp[as.nature] || T.ink;
  }
  function thirdInk(T) { return T.third || T.asp.minor; }
  function sector(cx, cy, r1, r2, a0, a1) {
    var big = E.norm(a1 - a0) > 180 ? 1 : 0, p0 = polar(cx, cy, r1, a0), p1 = polar(cx, cy, r1, a1), p2 = polar(cx, cy, r2, a1), p3 = polar(cx, cy, r2, a0);
    return 'M' + f1(p0.x) + ' ' + f1(p0.y) + 'A' + r1 + ' ' + r1 + ' 0 ' + big + ' 0 ' + f1(p1.x) + ' ' + f1(p1.y) + 'L' + f1(p2.x) + ' ' + f1(p2.y) + 'A' + r2 + ' ' + r2 + ' 0 ' + big + ' 1 ' + f1(p3.x) + ' ' + f1(p3.y) + 'Z';
  }

  /* ---------- special graphics: dial, compass, sheets of nine, graphic ephemeris ---------- */
  function txt(x, y, s, size, color, anchor, extra) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + size + '" text-anchor="' + (anchor || 'middle') + '" fill="' + color + '"' + (extra || '') + '>' + esc(s) + '</text>'; }
  function line(x1, y1, x2, y2, c, w, extra) { return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
  function circ(cx, cy, r, fill, stroke, w) { return '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + w + '"' : '') + '/>'; }
  function graphic(model, opts) {
    var T = THEMES[opts.theme] || THEMES.astrolabe, bd = opts.brand && (opts.brand.name || opts.brand.logo) ? opts.brand : null, H = bd ? 1084 : 1000, hf = ' font-family="' + esc(T.head) + '"', o = [], i, g = model.graphic, pal = signColors(T, opts);
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ' + H + '" width="1000" height="' + H + '" font-family="' + esc(T.num) + '"><rect x="0" y="0" width="1000" height="' + H + '" fill="' + T.bg + '"/>');
    if (bd) {
      var bc = bd.color || T.ink, tx = 26;
      o.push('<rect x="26" y="1004" width="948" height="' + (bd.color ? 3 : 1.2) + '" fill="' + esc(bc) + '"/>');
      if (bd.logo) { o.push('<image href="' + bd.logo + '" x="26" y="1016" width="58" height="58" preserveAspectRatio="xMinYMid meet"/>'); tx = 98; }
      if (bd.name) { o.push(txt(tx, bd.tag ? 1042 : 1052, 'Prepared by ' + bd.name, 20, esc(bc), 'start', ' font-weight="700"' + hf)); }
      if (bd.tag) { o.push(txt(tx, 1066, bd.tag, 15, T.soft, 'start')); }
    }
    function heads() {
      if (!opts.showDetails) { return; }
      var a = model.info.tl || [], b = (model.info.tr || []).concat(model.info.br || []), y = 36;
      if (a[0]) { o.push(txt(26, y, a[0].t, 22, T.ink, 'start', ' font-weight="700"' + hf)); }
      for (i = 1; i < Math.min(a.length, 4); i++) { o.push(txt(26, y + 4 + i * 20, a[i].t, 15, T.soft, 'start')); }
      for (i = 0; i < Math.min(b.length, 4); i++) { o.push(txt(974, y + i * 20, b[i].t, 15, T.soft, 'end')); }
    }
    function gl(key, x, y, s, lon) { return glyph(key, x, y, s, planetInk(key, T, opts, E.signOf(lon || 0), pal)); }
    /* small wheel used on the sheets of nine */
    function mini(w, cx, cy, r) {
      var asc = w.asc || 0, j, p, q, r2 = r * 0.84, rp = r * 0.71, ra = r * 0.56;
      function pt(rr, lon) { return polar(cx, cy, rr, 180 + lon - asc); }
      for (j = 0; j < 12; j++) {
        o.push('<path d="' + sector(cx, cy, f1(r), f1(r2), 180 + j * 30 - asc, 210 + j * 30 - asc) + '" fill="' + (opts.elementTint ? pal.fill[j] : 'none') + '" stroke="' + T.rule + '" stroke-width="0.7"/>');
        p = pt((r + r2) / 2, j * 30 + 15); o.push(glyph(SIGN_KEYS[j], p.x, p.y, r * 0.115, opts.elementTint ? pal.ink[j] : T.ink));
      }
      o.push(circ(cx, cy, r2, T.planetsFill, T.rule, 0.8), circ(cx, cy, ra, 'none', T.rule, 0.7));
      if (w.cusps) { for (j = 1; j <= 12; j++) { p = pt(ra, w.cusps[j]); q = pt(r2, w.cusps[j]); o.push(line(p.x, p.y, q.x, q.y, j % 3 === 1 ? T.ink : T.ruleSoft, j % 3 === 1 ? 1.5 : 0.7)); } }
      if (opts.showAspects) { for (j = 0; j < w.aspects.length; j++) { var as = w.aspects[j]; if (as.type === 'conj') { continue; } p = pt(ra, w.points[as.a].lon); q = pt(ra, w.points[as.b].lon); o.push(line(p.x, p.y, q.x, q.y, aspInk(as, T, opts), 0.9, ' stroke-opacity="0.75"')); } }
      var it = []; for (j = 0; j < w.keys.length; j++) { if (w.points[w.keys[j]]) { it.push({ key: w.keys[j], lon: w.points[w.keys[j]].lon, halfA: 5.6 }); } }
      spread(it);
      for (j = 0; j < it.length; j++) { p = pt(rp, it[j].disp); o.push(gl(it[j].key, p.x, p.y, r * 0.135, it[j].lon)); q = pt(ra, it[j].lon); o.push(circ(q.x, q.y, 1.6, T.ink)); }
    }
    if (g.kind === 'nine') {
      if (opts.showDetails) { o.push(txt(26, 38, model.info.tl[0].t, 22, T.ink, 'start', ' font-weight="700"' + hf), txt(26, 60, g.title, 15, T.soft, 'start'), txt(974, 38, (model.info.tl[2] || {}).t || '', 15, T.soft, 'end'), txt(974, 60, (model.info.tl[3] || {}).t || '', 15, T.soft, 'end')); }
      for (i = 0; i < g.wheels.length; i++) { var cx = 176 + (i % 3) * 324, cy = 220 + Math.floor(i / 3) * 306; o.push(txt(cx, cy - 134, g.wheels[i].title, 16, T.ink, 'middle', ' font-weight="700"' + hf)); mini(g.wheels[i], cx, cy, 126); if (g.wheels[i].sub) { o.push(txt(cx, cy + 145, g.wheels[i].sub, 13, T.soft)); } }
    } else if (g.kind === 'dial') {
      heads();
      var R = 400, a, p, q, names = ['Cardinal', 'Fixed', 'Mutable'];
      var dp = function (r, d) { return polar(500, 530, r, 90 + d * 4); };
      o.push(circ(500, 530, R, T.planetsFill, T.rule, 1.6), circ(500, 530, R - 46, 'none', T.rule, 1), circ(500, 530, 190, T.centerFill, T.rule, 1));
      if (opts.elementTint) { for (i = 0; i < 3; i++) { o.push('<path d="' + sector(500, 530, R, R - 46, 90 + i * 120, 210 + i * 120) + '" fill="' + mix(opts.zodiacColor === 'element' || !opts.zodiacColor ? MODAL[i] : pal.base[i * 4], T.bg, lum(T.bg) < 0.22 ? 0.6 : 0.72) + '" stroke="' + T.rule + '" stroke-width="1"/>'); } }
      for (i = 0; i < 90; i++) { a = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6; p = dp(R - 46, i); q = dp(R - 46 - a, i); o.push(line(p.x, p.y, q.x, q.y, i % 5 === 0 ? T.ink : T.rule, i % 5 === 0 ? 1.2 : 0.7)); if (i % 5 === 0) { p = dp(R - 23, i); o.push(txt(p.x, p.y, i % 30 + '\u00b0', i % 30 === 0 ? 17 : 14, T.ink, 'middle', ' dominant-baseline="central"' + (i % 30 === 0 ? ' font-weight="700"' : ''))); } }
      for (i = 0; i < 3; i++) { p = dp(R + 18, i * 30 + 15); o.push(txt(p.x, p.y, names[i], 15, T.soft, i === 1 ? 'middle' : i === 0 ? 'end' : 'start', ' dominant-baseline="central"' + hf)); }
      for (i = 0; i < 8; i++) { p = dp(190, i * 11.25); q = dp(R - 62, i * 11.25); o.push(line(p.x, p.y, q.x, q.y, T.ruleSoft, 0.8, i % 2 ? ' stroke-dasharray="3 5"' : '')); }
      var it = []; for (i = 0; i < g.keys.length; i++) { it.push({ key: g.keys[i], lon: (g.points[g.keys[i]].lon % 90) * 4, tl: g.points[g.keys[i]].lon, halfA: 4.6 }); }
      spread(it);
      for (i = 0; i < it.length; i++) {
        var c = planetInk(it[i].key, T, opts, E.signOf(it[i].tl), pal), e1 = polar(500, 530, R - 62, 90 + it[i].lon), e2 = polar(500, 530, R - 78, 90 + it[i].lon), e3 = polar(500, 530, R - 92, 90 + it[i].disp), e4 = polar(500, 530, R - 110, 90 + it[i].disp), e5 = polar(500, 530, R - 146, 90 + it[i].disp), d = E.fmtDeg(it[i].tl), e6 = polar(500, 530, 190, 90 + it[i].lon);
        o.push(line(e1.x, e1.y, e2.x, e2.y, c, 1.8), line(e2.x, e2.y, e3.x, e3.y, c, 0.8), glyph(it[i].key, e4.x, e4.y, 27, c), circ(e6.x, e6.y, 2.6, c));
        if (opts.showDegrees) { o.push(txt(e5.x, e5.y, d.deg + '\u00b0' + pad2(d.min) + '\u2032', 13, T.ink, 'middle', ' dominant-baseline="central"')); }
      }
      o.push(txt(500, 520, '90\u00b0 dial', 24, T.ink, 'middle', ' font-weight="700"' + hf), txt(500, 546, 'Hard aspects sit together', 15, T.soft), txt(500, 566, 'or straight across', 15, T.soft));
    } else if (g.kind === 'local') {
      heads();
      var L = function (r, az) { return polar(500, 540, r, 90 - az); }, dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], x1, x2;
      o.push(circ(500, 540, 380, T.planetsFill, T.rule, 1.6), circ(500, 540, 250, 'none', T.ruleSoft, 1), circ(500, 540, 120, 'none', T.ruleSoft, 1));
      for (i = 0; i < 360; i += 5) { x1 = L(380, i); x2 = L(380 - (i % 30 === 0 ? 14 : i % 10 === 0 ? 9 : 5), i); o.push(line(x1.x, x1.y, x2.x, x2.y, T.rule, i % 30 === 0 ? 1.4 : 0.7)); }
      for (i = 0; i < 8; i++) { x1 = L(404, i * 45); o.push(txt(x1.x, x1.y, dirs[i], i % 2 ? 17 : 26, T.ink, 'middle', ' dominant-baseline="central" font-weight="700"' + hf)); x1 = L(366, i * 45); x2 = L(0, 0); o.push(line(x1.x, x1.y, x2.x, x2.y, T.ruleSoft, i % 2 ? 0.6 : 1)); }
      var la = []; for (i = 0; i < g.rows.length; i++) { la.push({ key: g.rows[i].key, lon: E.norm(-g.rows[i].az), row: g.rows[i], halfA: 4.2 }); }
      spread(la);
      for (i = 0; i < la.length; i++) {
        var rw = la[i].row, ck = planetInk(rw.key, T, opts, rw.sign, pal), az = E.norm(-la[i].disp), up = rw.alt >= 0, s1 = L(380, rw.az), s2 = L(318, rw.az), s3 = L(314, az), s4 = L(380, rw.az + 180);
        o.push(line(500, 540, s2.x, s2.y, ck, 2.2, up ? '' : ' stroke-dasharray="7 5"'), line(s2.x, s2.y, s1.x, s1.y, ck, 1, ' stroke-opacity="0.5"'), line(500, 540, s4.x, s4.y, ck, 0.9, ' stroke-opacity="0.45" stroke-dasharray="2 5"'), circ(s3.x, s3.y, 19, T.bg, ck, 1.4), glyph(rw.key, s3.x, s3.y, 24, ck));
      }
      o.push(circ(500, 540, 7, T.ink), txt(500, 972, 'Solid line: above the horizon | Dashed line: below the horizon | Dotted line: the opposite direction', 15, T.soft));
    } else if (g.kind === 'ephem') {
      heads();
      var X0 = 70, X1 = 900, Y0 = 130, Y1 = 950, n = g.times.length, m = g.mod, k, j, v, pv, path;
      var X = function (t) { return X0 + (t - g.times[0]) / (g.times[n - 1] - g.times[0]) * (X1 - X0); }, Y = function (d) { return Y0 + d / m * (Y1 - Y0); };
      o.push('<rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '" fill="' + T.planetsFill + '" stroke="' + T.rule + '" stroke-width="1.2"/>');
      for (i = 0; i <= m; i += m > 90 ? 30 : 5) { o.push(line(X0, Y(i), X1, Y(i), T.ruleSoft, i % 15 === 0 ? 0.9 : 0.5), txt(X0 - 8, Y(i) + 4, i + '\u00b0', 12, T.soft, 'end')); }
      for (i = 0; i < g.months.length; i++) { var mx = X(g.months[i].t); if (mx < X0 - 1 || mx > X1 + 1) { continue; } o.push(line(mx, Y0, mx, Y1, T.ruleSoft, 0.8)); if (X1 - mx > 40) { o.push(txt(mx + 4, Y0 - 8, g.months[i].l, 13, T.ink, 'start')); } }
      var rl = []; for (i = 0; i < g.natal.length; i++) { rl.push({ key: g.natal[i].key, lon: g.natal[i].lon, y: Y(g.natal[i].lon % m) }); }
      rl.sort(function (x, y) { return x.y - y.y; }); for (i = 0; i < rl.length; i++) { rl[i].ly = Math.max(rl[i].y, i ? rl[i - 1].ly + 21 : Y0); } for (i = rl.length - 1; i >= 0; i--) { rl[i].ly = Math.min(rl[i].ly, i < rl.length - 1 ? rl[i + 1].ly - 21 : Y1); }
      for (i = 0; i < rl.length; i++) { var nc = planetInk(rl[i].key, T, opts, E.signOf(rl[i].lon), pal); o.push(line(X0, rl[i].y, X1, rl[i].y, nc, 1, ' stroke-dasharray="6 4" stroke-opacity="0.8"'), line(X1, rl[i].y, X1 + 22, rl[i].ly, nc, 0.7), glyph(rl[i].key, X1 + 38, rl[i].ly, 20, nc)); }
      var lab = [];
      for (k = 0; k < g.series.length; k++) {
        var sc = readable(PLANET_INK[g.series[k].key] || T.ink, T.bg, 3.6); if (opts.theme === 'print') { sc = T.ink; } path = ''; pv = null;
        for (j = 0; j < n; j++) { v = g.series[k].v[j] % m; path += (pv === null || Math.abs(v - pv) > m / 2 ? 'M' : 'L') + f1(X(g.times[j])) + ' ' + f1(Y(v)); pv = v; }
        o.push('<path d="' + path + '" fill="none" stroke="' + sc + '" stroke-width="' + (g.series[k].fast ? 1.1 : 2.3) + '" stroke-linejoin="round"/>');
        lab.push({ key: g.series[k].key, y: Y(g.series[k].v[0] % m), c: sc });
      }
      lab.sort(function (x, y) { return x.y - y.y; }); for (i = 0; i < lab.length; i++) { lab[i].ly = Math.max(lab[i].y, i ? lab[i - 1].ly + 23 : Y0 + 8); } for (i = lab.length - 1; i >= 0; i--) { lab[i].ly = Math.min(lab[i].ly, i < lab.length - 1 ? lab[i + 1].ly - 23 : Y1 - 8); }
      for (i = 0; i < lab.length; i++) { o.push(circ(X0 + 16, lab[i].ly, 11.5, T.bg, lab[i].c, 1.2), glyph(lab[i].key, X0 + 16, lab[i].ly, 16, lab[i].c)); }
      o.push(txt(500, 980, 'Solid lines: planets moving now | Dashed lines: birth chart | Where they cross, the transit is exact', 15, T.soft));
    }
    o.push('</svg>');
    return o.join('');
  }

  root.CDS_RENDER = { PALETTES: PALETTES, OWN_ELEM: OWN_ELEM, baseColors: baseColors, signColors: signColors, planetInk: planetInk, graphic: graphic, contrast: contrast, THEMES: THEMES, wheel: wheel, grid: grid, glyphSVG: glyphSVG, aspectSymbol: aspectSymbol, GROUP_OF: GROUP_OF, esc: esc };
})(typeof window !== 'undefined' ? window : globalThis);

/* Rectification engine (cds rect) | ES5 | shared with the public Rectification Station (rts v1.1) */
window.CDS_RECT_TYPES = [
  {id:'marriage', n:'Marriage or commitment', ang:['DSC','ASC'], pl:['Venus','Jupiter','Moon','Mars'], h:[7,1]},
  {id:'partner', n:'Meeting a major partner', ang:['DSC','ASC'], pl:['Venus','Mars','Jupiter','Uranus'], h:[7,5]},
  {id:'divorce', n:'Divorce or separation', ang:['DSC','ASC'], pl:['Uranus','Saturn','Pluto','Mars'], h:[7]},
  {id:'child', n:'Birth of a child', ang:['IC','ASC'], pl:['Jupiter','Moon','Venus'], h:[5]},
  {id:'parentDeath', n:'Death of a parent', ang:['IC','MC'], pl:['Saturn','Pluto','Sun','Moon'], h:[4,10,8]},
  {id:'lossOther', n:'Death of another loved one', ang:['IC','ASC'], pl:['Saturn','Pluto','Neptune'], h:[8,12]},
  {id:'move', n:'Move or relocation', ang:['IC'], pl:['Uranus','Moon','Jupiter'], h:[4,9]},
  {id:'career', n:'Career start, promotion or business launch', ang:['MC'], pl:['Sun','Jupiter','Saturn'], h:[10,6]},
  {id:'careerLoss', n:'Job loss or career setback', ang:['MC'], pl:['Saturn','Uranus','Neptune','Pluto'], h:[10,6]},
  {id:'education', n:'Graduation or education milestone', ang:['MC','ASC'], pl:['Jupiter','Mercury','Saturn'], h:[9,3]},
  {id:'accident', n:'Accident or injury', ang:['ASC'], pl:['Mars','Uranus','Saturn'], h:[1,6,8,12]},
  {id:'illness', n:'Surgery or serious illness', ang:['ASC'], pl:['Mars','Saturn','Pluto','Neptune'], h:[6,1,8,12]},
  {id:'spirit', n:'Spiritual awakening or major turning point', ang:['ASC','MC'], pl:['Neptune','Jupiter','Pluto','Uranus'], h:[9,12,1]},
  {id:'travel', n:'Long journey or time abroad', ang:['ASC','MC'], pl:['Jupiter','Uranus'], h:[9]},
  {id:'other', n:'Other major life event', ang:['ASC','MC','DSC','IC'], pl:[], h:[]}
 ];
window.CDS_RECT_ENGINE = (function(){
 var D=Math.PI/180, DAY=86400000, YEAR=365.2422*DAY;
 var BODIES=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
 var SLOW=['Jupiter','Saturn','Uranus','Neptune','Pluto'];
 var RULER=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
 function AE(){return window.Astronomy}
 function n360(x){x=x%360;return x<0?x+360:x}
 function sep(a,b){var d=Math.abs(n360(a-b));return d>180?360-d:d}
 function lonOf(body,ms){var a=AE(),t=a.MakeTime(new Date(ms)),v=a.GeoVector(body,t,true),r=a.RotateVector(a.Rotation_EQJ_ECT(t),v);return n360(Math.atan2(r.y,r.x)/D)}
 function oblOf(ms){var a=AE();return a.e_tilt(a.MakeTime(new Date(ms))).tobl}
 function ramcOf(ms,lon){var a=AE();return n360(a.SiderealTime(new Date(ms))*15+lon)}
 function ascFrom(ramc,lat,eps){var th=ramc*D,ph=lat*D,e=eps*D;return n360(Math.atan2(Math.cos(th),-(Math.sin(th)*Math.cos(e)+Math.tan(ph)*Math.sin(e)))/D)}
 function mcFrom(ramc,eps){var th=ramc*D,e=eps*D;return n360(Math.atan2(Math.sin(th),Math.cos(th)*Math.cos(e))/D)}
 function raDec(lonDeg,eps){var l=lonDeg*D,e=eps*D;return {ra:n360(Math.atan2(Math.sin(l)*Math.cos(e),Math.cos(l))/D),dec:Math.asin(Math.sin(e)*Math.sin(l))/D}}
 /* Placidus cusps by iteration; falls back to Porphyry near the poles */
 function placidus(ramc,lat,eps){
  var asc=ascFrom(ramc,lat,eps),mc=mcFrom(ramc,eps),c=[];c[1]=asc;c[10]=mc;c[7]=n360(asc+180);c[4]=n360(mc+180);
  var e=eps*D,ph=lat*D,ok=Math.abs(lat)<66;
  if(ok){
   var spec=[[11,1/3,1],[12,2/3,1],[2,2/3,0],[3,1/3,0]];
   for(var i=0;i<4;i++){var h=spec[i][0],f=spec[i][1],up=spec[i][2],x;
    var guess=up?n360(ramc+30*(h===11?1:2)):n360(ramc+90+30*(h===2?1:2));x=guess;
    for(var it=0;it<40;it++){var lonp=mcFrom(x,eps);var dec=Math.asin(Math.sin(e)*Math.sin(lonp*D));var ad=Math.asin(Math.max(-1,Math.min(1,Math.tan(ph)*Math.tan(dec))))/D;
     var nx=up?n360(ramc+f*(90+ad)):n360(ramc+180-f*(90-ad));
     if(Math.abs(n360(nx-x+180)-180)<1e-7){x=nx;break}x=nx}
    var L=mcFrom(x,eps);c[h]=L}
   /* mcFrom gives the ecliptic point on the meridian of RA x; correct to the point with RA x (same thing on the ecliptic) */
   c[5]=n360(c[11]+180);c[6]=n360(c[12]+180);c[8]=n360(c[2]+180);c[9]=n360(c[3]+180);
  } else {
   var sp1=n360(c[4]-asc);
   c[2]=n360(asc+sp1/3);c[3]=n360(asc+2*sp1/3);var sp2=n360(mc-c[4]);c[5]=n360(c[4]+sp2/3);c[6]=n360(c[4]+2*sp2/3);
   c[8]=n360(c[2]+180);c[9]=n360(c[3]+180);c[11]=n360(c[5]+180);c[12]=n360(c[6]+180);
  }
  return c;
 }
 function houseOf(lonP,c){for(var h=1;h<=12;h++){var a=c[h],b=c[h%12+1];var w=n360(b-a),d=n360(lonP-a);if(d<w)return h}return 1}

 /* ---- build a search over a birth-time window ---- */
 function setup(o){
  /* o: {centerMs, halfMin, stepMin, lat, lon} */
  var s={o:o,lat:o.lat,lon:o.lon,start:o.centerMs-o.halfMin*60000,end:o.centerMs+o.halfMin*60000,step:(o.stepMin||2)*60000};
  s.eps=oblOf(o.centerMs);s.ramc0=ramcOf(s.start,o.lon);
  var grid=[],g=30*60000,t;
  for(t=s.start-g;t<=s.end+g;t+=g){var row={t:t,p:[]};for(var i=0;i<BODIES.length;i++)row.p.push(lonOf(BODIES[i],t));grid.push(row)}
  s.grid=grid;s.g=g;
  s.cands=[];for(t=s.start;t<=s.end+1;t+=s.step)s.cands.push(chartAt(s,t));
  return s;
 }
 function interp(s,t){var k=Math.floor((t-s.grid[0].t)/s.g);if(k<0)k=0;if(k>s.grid.length-2)k=s.grid.length-2;var a=s.grid[k],b=s.grid[k+1],f=(t-a.t)/s.g,out=[];
  for(var i=0;i<a.p.length;i++){var d=n360(b.p[i]-a.p[i]+180)-180;out.push(n360(a.p[i]+d*f))}return out}
 function chartAt(s,t){var ramc=n360(s.ramc0+(t-s.start)/DAY*360.98564736629);var asc=ascFrom(ramc,s.lat,s.eps),mc=mcFrom(ramc,s.eps);var p=interp(s,t);var cusps=placidus(ramc,s.lat,s.eps);var hs=[];for(var i=0;i<p.length;i++)hs.push(houseOf(p[i],cusps));
  return {t:t,ramc:ramc,asc:asc,mc:mc,dsc:n360(asc+180),ic:n360(mc+180),p:p,cusps:cusps,h:hs}}

 /* ---- event samples (independent of the candidate) ---- */
 function prepEvents(s,events,birthMs){
  var out=[];
  for(var i=0;i<events.length;i++){var e=events[i];var ms=e.ms,list=[];
   if(e.prec==='day')list=[ms];else if(e.prec==='month'){for(var k=0;k<5;k++)list.push(ms+(k-2)*6*DAY)}else{for(var m=0;m<13;m++)list.push(ms+(m-6)*28*DAY)}
   var samp=[];
   for(var j=0;j<list.length;j++){var age=(list[j]-birthMs)/YEAR;if(age<0)continue;var tr={};
    for(var b=4;b<BODIES.length;b++)tr[BODIES[b]]=lonOf(BODIES[b],list[j]);
    var progT=birthMs+age*DAY;
    samp.push({ms:list[j],age:age,tr:tr,sunP:lonOf('Sun',progT),moonP:lonOf('Moon',progT)})}
   out.push({ev:e,type:e.typeObj,samp:samp,age:(ms-birthMs)/YEAR});
  }
  return out;
 }
 var PREC={day:{w:1,tr:1.0,arc:0.75,pd:0.25},month:{w:0.75,tr:1.5,arc:0.9,pd:0.35},year:{w:0.4,tr:2.0,arc:1.1,pd:0.6}};
 var ANG=['ASC','MC','DSC','IC'];
 function angVal(c,a){return a==='ASC'?c.asc:a==='MC'?c.mc:a==='DSC'?c.dsc:c.ic}
 function rel(type,ang,pl){if(!type||type.id==='other')return 1;var a=ang&&type.ang.indexOf(ang)>-1,p=pl&&type.pl.indexOf(pl)>-1;if(!a&&!p)return 0;return (a?1.2:0.8)*(p?1.25:0.8)}

 /* score one prepared event for one candidate chart; returns {score, hits[]} */
 function scoreEvent(s,c,pe,opts,wantHits){
  var P=PREC[pe.ev.prec]||PREC.day,type=pe.type,hits=[],tot=0,i,j,k,a;
  var key=opts&&opts.key==='ptolemy'?1:0.98564733;
  var sunN=c.p[0];
  var ws=[];function add(w,txt){if(w<=0)return;ws.push(w);if(wantHits)hits.push({w:w,t:txt})}
  /* 1. transits of slow planets (and Mars for sudden events) to the angles */
  var trBodies=SLOW.slice();if(type&&(type.pl.indexOf('Mars')>-1))trBodies.push('Mars');
  for(i=0;i<trBodies.length;i++){var b=trBodies[i];for(j=0;j<4;j++){var best=99;for(k=0;k<pe.samp.length;k++){var d=sep(pe.samp[k].tr[b],angVal(c,ANG[j]));if(d<best)best=d}
   if(best<P.tr)add((1-best/P.tr)*rel(type,ANG[j],b),'Transiting '+b+' conjunct the '+ANG[j]+' ('+best.toFixed(1)+'°)')}}
  /* 2. solar arc directions */
  var asp=[0,90,180];
  for(k=0;k<pe.samp.length;k++){var sm=pe.samp[k];var arc=n360(sm.sunP-sunN);sm._arc=arc}
  for(j=0;j<2;j++){var A=ANG[j];var base=angVal(c,A);for(i=0;i<10;i++){for(a=0;a<3;a++){var bestA=99;for(k=0;k<pe.samp.length;k++){var d2=sep(n360(base+pe.samp[k]._arc),n360(c.p[i]+asp[a]));if(d2<bestA)bestA=d2}
   if(bestA<P.arc)add(1.1*(1-bestA/P.arc)*rel(type,A,BODIES[i]),'Solar arc '+A+' '+(asp[a]===0?'conjunct':asp[a]===90?'square':'opposite')+' natal '+BODIES[i]+' ('+bestA.toFixed(2)+'°)')}}}
  for(i=0;i<10;i++){if(i===0)continue;for(j=0;j<4;j++){var bestB=99;for(k=0;k<pe.samp.length;k++){var d3=sep(n360(c.p[i]+pe.samp[k]._arc),angVal(c,ANG[j]));if(d3<bestB)bestB=d3}
   if(bestB<P.arc)add(1.1*(1-bestB/P.arc)*rel(type,ANG[j],BODIES[i]),'Solar arc '+BODIES[i]+' conjunct the natal '+ANG[j]+' ('+bestB.toFixed(2)+'°)')}}
  /* 3. secondary progressed angles (Naibod in right ascension) and the progressed Moon */
  for(k=0;k<pe.samp.length;k++){var pr=n360(c.ramc+pe.samp[k].age*0.98564733);pe.samp[k]._pmc=mcFrom(pr,s.eps);pe.samp[k]._pasc=ascFrom(pr,s.lat,s.eps)}
  var PA=[['_pasc','progressed ASC','ASC'],['_pmc','progressed MC','MC']];
  for(j=0;j<2;j++){for(i=0;i<10;i++){var bestC=99;for(k=0;k<pe.samp.length;k++){var d4=sep(pe.samp[k][PA[j][0]],c.p[i]);if(d4<bestC)bestC=d4}
   if(bestC<P.arc)add(1.0*(1-bestC/P.arc)*rel(type,PA[j][2],BODIES[i]),'The '+PA[j][1]+' conjunct natal '+BODIES[i]+' ('+bestC.toFixed(2)+'°)')}}
  for(j=0;j<4;j++){for(a=0;a<3;a++){var bestD=99;for(k=0;k<pe.samp.length;k++){var d5=sep(pe.samp[k].moonP,n360(angVal(c,ANG[j])+asp[a]));if(d5<bestD)bestD=d5}
   if(bestD<P.arc&&!(a>0&&j>1))add(0.8*(1-bestD/P.arc)*rel(type,ANG[j],'Moon'),'Progressed Moon '+(asp[a]===0?'conjunct':asp[a]===90?'square':'opposite')+' the '+ANG[j]+' ('+bestD.toFixed(2)+'°)')}}
  /* 4. zodiacal primary directions to the MC and ASC (direct motion) */
  var phi=s.lat*D,oaAsc=n360(c.ramc+90),age=pe.age;
  for(i=0;i<10;i++){for(a=0;a<3;a++){var pt=n360(c.p[i]+asp[a]);var rd=raDec(pt,s.eps);
    var arcMC=n360(rd.ra-c.ramc),ageMC=arcMC/key;if(Math.abs(ageMC-age)<P.pd)add(1.2*(1-Math.abs(ageMC-age)/P.pd)*rel(type,'MC',BODIES[i]),'Primary direction: '+BODIES[i]+(asp[a]?(asp[a]===90?' square':' opposite'):'')+' to the MC at age '+ageMC.toFixed(1));
    var x=Math.tan(phi)*Math.tan(rd.dec*D);if(Math.abs(x)<1){var oa=n360(rd.ra-Math.asin(x)/D);var arcA=n360(oa-oaAsc),ageA=arcA/key;if(Math.abs(ageA-age)<P.pd)add(1.2*(1-Math.abs(ageA-age)/P.pd)*rel(type,'ASC',BODIES[i]),'Primary direction: '+BODIES[i]+(asp[a]?(asp[a]===90?' square':' opposite'):'')+' to the ASC at age '+ageA.toFixed(1))}}}
  /* 5. annual profection: the time lord of the year */
  var ascSign=Math.floor(c.asc/30),yr=Math.floor(age);var prof=(ascSign+yr)%12,lord=RULER[prof];
  if(type&&type.pl.indexOf(lord)>-1)add(0.4,'Profection year: '+lord+' is the time lord (house '+(yr%12+1)+' year)');
  ws.sort(function(x,y){return y-x});tot=(ws[0]||0)+0.5*(ws[1]||0)+0.25*(ws[2]||0);
  if(wantHits)hits.sort(function(x,y){return y.w-x.w});
  var capped=Math.min(tot,3)*P.w;
  return {score:capped,raw:tot,hits:hits};
 }

 /* life-pattern indicators: 0 (absent) to 1 (strongly shown) for one candidate chart */
 function idx(n){return ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'].indexOf(n)}
 function inH(c,n,hs){return hs.indexOf(c.h[idx(n)])>-1}
 function nearAng(c,n,ang,orb){return sep(c.p[idx(n)],angVal(c,ang))<=orb}
 function cuspSign(c,h){return Math.floor(c.cusps[h]/30)}
 function count(c,hs){var k=0;for(var i=0;i<10;i++)if(hs.indexOf(c.h[i])>-1)k++;return k}
 var IND={
  earlyMarriage:function(c){return (inH(c,'Venus',[1,7,10,4])||inH(c,'Moon',[7])||inH(c,'Jupiter',[7]))?1:0.2},
  lateMarriage:function(c){return (inH(c,'Saturn',[7,1])||nearAng(c,'Saturn','DSC',8))?1:0.2},
  manyMarriages:function(c){return (inH(c,'Uranus',[7])||inH(c,'Mars',[7])||inH(c,'Pluto',[7]))?1:0.2},
  manyChildren:function(c){var w=[3,7,11].indexOf(cuspSign(c,5))>-1;return (inH(c,'Jupiter',[5])||inH(c,'Venus',[5])||inH(c,'Moon',[5]))?1:(w?0.6:0.2)},
  fewChildren:function(c){var b=[2,4,5].indexOf(cuspSign(c,5))>-1;return (inH(c,'Saturn',[5])||inH(c,'Uranus',[5]))?1:(b?0.6:0.2)},
  manyMoves:function(c){return Math.min(1,0.2+0.25*count(c,[9,3])+(inH(c,'Moon',[4,9])||inH(c,'Uranus',[4])?0.4:0))},
  publicCareer:function(c){return (inH(c,'Sun',[10])||inH(c,'Moon',[10])||inH(c,'Jupiter',[10])||nearAng(c,'Sun','MC',10))?1:Math.min(0.6,0.2+0.15*count(c,[10]))},
  artistic:function(c){var ang=[1,4,7,10,5];return (inH(c,'Venus',ang)||inH(c,'Neptune',ang))?1:0.2},
  accidents:function(c){return (inH(c,'Mars',[1])||inH(c,'Uranus',[1])||nearAng(c,'Mars','ASC',8))?1:0.2},
  health:function(c){return (inH(c,'Saturn',[6,1,12])||inH(c,'Neptune',[6,1]))?1:0.2},
  spiritual:function(c){return (inH(c,'Neptune',[9,12])||inH(c,'Moon',[9,12])||inH(c,'Jupiter',[9,12]))?1:0.2},
  siblings:function(c){return (inH(c,'Jupiter',[3])||inH(c,'Venus',[3])||inH(c,'Moon',[3]))?1:Math.min(0.6,0.2+0.2*count(c,[3]))},
  selfEmployed:function(c){return (inH(c,'Uranus',[10,1])||inH(c,'Mars',[10,1])||inH(c,'Sun',[10,1]))?1:0.2},
  solitude:function(c){return (count(c,[12])>=3||inH(c,'Sun',[12]))?1:0.2+0.15*count(c,[12])},
  parentLoss:function(c){return (inH(c,'Saturn',[4,10])||inH(c,'Pluto',[4,10])||nearAng(c,'Saturn','IC',8)||nearAng(c,'Saturn','MC',8))?1:0.2}
 };

 /* questionnaire score for one candidate */
 function qScore(c,ans){
  var t=0,parts=[];
  if(ans.rise){var r=ans.rise[Math.floor(c.asc/30)];if(r){t+=r*1.5;parts.push(['Rising sign answer',r*1.5])}}
  if(ans.moon){var m=ans.moon[Math.floor(c.p[1]/30)];if(m){t+=m*1.5;parts.push(['Moon sign answer',m*1.5])}}
  if(ans.sun){var su=ans.sun[Math.floor(c.p[0]/30)];if(su){t+=su*1.5;parts.push(['Sun sign answer',su*1.5])}}
  if(ans.parents){for(var i=0;i<ans.parents.length;i++)if(ans.parents[i]===Math.floor(c.asc/30)){t+=0.5;parts.push(['Parent Sun sign matches the Rising sign',0.5])}}
  if(ans.patterns){var ps=0;for(var id in ans.patterns){var v=ans.patterns[id];if(!v||!IND[id])continue;ps+=v*(IND[id](c)-0.5)*0.8}t+=ps;if(ps)parts.push(['Life patterns',ps])}
  return {score:t,parts:parts};
 }

 /* Trutine of Hermes (prenatal epoch), simplified rule set */
 function hermes(s,c,gestDays){
  var sun=c.p[0],moon=c.p[1],wax=n360(moon-sun)<180,target=wax?c.asc:c.dsc;
  var best=null,t0=c.t-300*DAY;
  var prev=sep(lonOf('Moon',t0),target),pl=n360(lonOf('Moon',t0)-target);
  for(var d=300;d>=240;d-=0.25){var tt=c.t-d*DAY;var ml=lonOf('Moon',tt);var diff=n360(ml-target);
   if(pl>300&&diff<60){/* crossing */var g=d;var cand={days:g,ms:tt};if(!best||Math.abs(g-273)<Math.abs(best.days-273))best=cand}pl=diff}
  var res={waxing:wax,targetAngle:wax?'ASC':'DSC',target:target,epoch:best};
  if(best&&gestDays){var conception=gestDays-14;res.diff=best.days-conception;res.ok=Math.abs(res.diff)<=3}
  return res;
 }

 function run(s,prepped,ans,opts){
  var res=[];
  for(var i=0;i<s.cands.length;i++){var c=s.cands[i],ev=0;for(var j=0;j<prepped.length;j++)ev+=scoreEvent(s,c,prepped[j],opts,false).score;
   var q=qScore(c,ans||{});var h=0;if(opts&&opts.gestDays){var hm=hermesFast(s,c,opts.gestDays);if(hm)h=0.6}
   res.push({c:c,ev:ev,q:q.score,herm:h,total:ev+q.score+h})}
  /* light smoothing so single-step spikes do not dominate */
  for(var k=0;k<res.length;k++){var a=res[Math.max(0,k-1)].total,b=res[k].total,d=res[Math.min(res.length-1,k+1)].total;res[k].smooth=(a+2*b+d)/4}
  return res;
 }
 /* faster Hermes check for scoring: compare the epoch date with the expected conception date */
 function hermesFast(s,c,gestDays){var conc=c.t-(gestDays-14)*DAY;var wax=n360(c.p[1]-c.p[0])<180,target=wax?c.asc:c.dsc;
  for(var d=-3;d<=3;d+=0.5){var ml=lonOf('Moon',conc+d*DAY);if(sep(ml,target)<7)return true}return false}

 function peaks(res,n,minSepMin){
  var idxs=[];for(var i=0;i<res.length;i++)idxs.push(i);
  idxs.sort(function(a,b){return res[b].smooth-res[a].smooth});
  var out=[];for(var k=0;k<idxs.length&&out.length<n;k++){var r=res[idxs[k]],ok=true;for(var j=0;j<out.length;j++)if(Math.abs(out[j].c.t-r.c.t)<minSepMin*60000)ok=false;if(ok)out.push(r)}
  return out;
 }

 /* chance test: rescore with random event dates, keep event types and precision */
 function chance(s,events,birthMs,maxAgeYears,runs,opts,seed){
  var rnd=seed||7;function R(){rnd=(rnd*16807)%2147483647;return rnd/2147483647}
  var coarse=[];for(var i=0;i<s.cands.length;i+=2)coarse.push(s.cands[i]);
  function best(prep){var m=-1;for(var i=0;i<coarse.length;i++){var e=0;for(var j=0;j<prep.length;j++)e+=scoreEvent(s,coarse[i],prep[j],opts,false).score;if(e>m)m=e}return m}
  var realPrep=prepEvents(s,events,birthMs);var real=best(realPrep);var vals=[];
  for(var r=0;r<runs;r++){var fake=[];for(var j=0;j<events.length;j++){var e=events[j];var age=3+R()*Math.max(1,maxAgeYears-3);fake.push({ms:birthMs+age*YEAR,prec:e.prec,typeObj:e.typeObj})}
   vals.push(best(prepEvents(s,fake,birthMs)))}
  var mean=0;for(var v=0;v<vals.length;v++)mean+=vals[v];mean/=vals.length;var sd=0;for(v=0;v<vals.length;v++)sd+=(vals[v]-mean)*(vals[v]-mean);sd=Math.sqrt(sd/Math.max(1,vals.length-1))||0.001;
  var z=(real-mean)/sd;
  return {real:real,mean:mean,sd:sd,z:z,verdict:z>=2?'supported':z>=1?'suggestive':'unclear'};
 }

 return {hermesFast:hermesFast,BODIES:BODIES,RULER:RULER,n360:n360,sep:sep,lonOf:lonOf,ascFrom:ascFrom,mcFrom:mcFrom,setup:setup,chartAt:chartAt,prepEvents:prepEvents,scoreEvent:scoreEvent,qScore:qScore,IND:IND,hermes:hermes,run:run,peaks:peaks,chance:chance,placidus:placidus,houseOf:houseOf,YEAR:YEAR,DAY:DAY};
})();

/* Chart Design Station interface (cds) | ES5 */
(function (root) {
  'use strict';
  var E, R, doc = root.document;
  var PLANETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  var EXTRA = ['Chiron', 'NNode', 'SNode', 'Lilith', 'Fortune', 'Spirit', 'Vertex', 'Ceres', 'Pallas', 'Juno', 'Vesta', 'Eris'];
  var NAMES = { Earth: 'Earth', Sun: 'Sun', Moon: 'Moon', Mercury: 'Mercury', Venus: 'Venus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturn', Uranus: 'Uranus', Neptune: 'Neptune', Pluto: 'Pluto', Chiron: 'Chiron', Ceres: 'Ceres', Pallas: 'Pallas', Juno: 'Juno', Vesta: 'Vesta', Eris: 'Eris', NNode: 'North Node', SNode: 'South Node', Lilith: 'Lilith', Fortune: 'Part of Fortune', Spirit: 'Part of Spirit', Vertex: 'Vertex', ASC: 'Ascendant', MC: 'Midheaven', DSC: 'Descendant', IC: 'Imum Coeli' };
  var TYPES = {
    natal: { g: 'Birth', label: 'Birth chart', two: false, ev: null, d: 'The sky at the moment of birth.' },
    relocated: { g: 'Birth', label: 'Relocated chart', two: false, ev: 'place', d: 'The birth chart with the houses and angles of another city.' },
    draconic: { g: 'Birth', label: 'Draconic (soul) chart', two: false, ev: null, around: true, aroundScale: 0.3, d: 'The zodiac measured from the North Node. Often read as the soul behind the personality.' },
    helio: { g: 'Birth', label: 'Heliocentric chart', two: false, ev: null, d: 'The planets seen from the Sun instead of from Earth.' },
    moment: { g: 'Birth', label: 'Any moment (event or question)', two: false, ev: 'datetime', noPerson: true, d: 'A chart for an event, a launch or a question.' },
    transits: { g: 'Timing', label: 'Birth chart with transits', two: false, ev: 'datetime', bi: true, outer: 'Transits', scale: 0.45, solo: true, d: 'Where the planets are on any date, around the birth chart.' },
    progressions: { g: 'Timing', label: 'Secondary progressions', two: false, ev: 'date', bi: true, outer: 'Progressed', scale: 0.15, solo: true, d: 'One day of motion for each year of life. Shows inner growth.' },
    solararc: { g: 'Timing', label: 'Solar arc directions', two: false, ev: 'date', bi: true, outer: 'Solar arc', scale: 0.15, solo: true, d: 'Every point moves forward at the speed of the progressed Sun.' },
    triwheel: { g: 'Timing', label: 'Birth, progressions and transits', two: false, ev: 'datetime', x: true, d: 'Three rings: the birth chart, inner growth and outer events together.' },
    progarc: { g: 'Timing', label: 'Birth, progressions and solar arc', two: false, ev: 'date', x: true, d: 'Three rings that compare two timing methods for the same date.' },
    tertiary: { g: 'Timing', label: 'Tertiary progressions', two: false, ev: 'date', x: true, outer: 'Tertiary progressed', solo: true, d: 'One day of motion for each lunar month of life. Good for month by month timing.' },
    minorprog: { g: 'Timing', label: 'Minor progressions', two: false, ev: 'date', x: true, outer: 'Minor progressed', solo: true, d: 'One lunar month of motion for each year of life. Faster than secondary progressions.' },
    prognewmoon: { g: 'Timing', label: 'Progressed New Moon', two: false, ev: 'date', x: true, outer: 'New Moon', solo: true, d: 'The New Moon that began the client\'s current 30 year progressed cycle.' },
    ephemeris: { g: 'Timing', label: 'Graphic ephemeris (one year)', two: false, ev: 'ephem', x: true, d: 'A full year of transits as lines that cross the birth chart.' },
    solarreturn: { g: 'Returns', label: 'Solar return', two: false, ev: 'year', around: true, d: 'The chart for the client\'s birthday year.' },
    lunarreturn: { g: 'Returns', label: 'Lunar return', two: false, ev: 'after', around: true, d: 'The Moon back at its birth position. Shows the month ahead.' },
    lunaropp: { g: 'Returns', label: 'Lunar opposition', two: false, ev: 'after', x: true, around: true, d: 'The Moon opposite its birth position, halfway through the lunar return month.' },
    planetreturn: { g: 'Returns', label: 'Planet return', two: false, ev: 'planet', around: true, d: 'Saturn, Jupiter, Mars, Venus or Mercury back at its birth position.' },
    synastry: { g: 'Two people', label: 'Synastry', two: true, ev: null, bi: true, outer: 'Second person', scale: 0.75, d: 'One person\'s planets around the other person\'s chart.' },
    composite: { g: 'Two people', label: 'Composite', two: true, ev: null, d: 'The midpoints between two charts. Describes the relationship itself.' },
    davison: { g: 'Two people', label: 'Davison relationship chart', two: true, ev: null, d: 'The moment and place halfway between two births.' },
    compnatals: { g: 'Two people', label: 'Composite with both birth charts', two: true, ev: null, x: true, d: 'Three rings that show how each person meets the relationship.' },
    progcomposite: { g: 'Two people', label: 'Progressed composite', two: true, ev: 'date', x: true, around: true, aroundScale: 0.15, d: 'The composite of both progressed charts. Shows how the relationship is growing.' },
    harmonic: { g: 'Special charts', label: 'Harmonic chart', two: false, ev: 'harmonic', around: true, aroundScale: 0.3, d: 'Every position multiplied by one number, to bring out hidden patterns.' },
    harmonics9: { g: 'Special charts', label: 'Nine harmonics on one page', two: false, ev: null, x: true, d: 'The 2nd to the 10th harmonic side by side.' },
    persona: { g: 'Special charts', label: 'Persona chart', two: false, ev: 'persona', x: true, around: true, d: 'The moment in the first year of life when the Sun reached a planet\'s birth position. Gives that planet its own chart.' },
    personas9: { g: 'Special charts', label: 'Nine persona charts on one page', two: false, ev: null, x: true, d: 'Persona charts from the Moon to Pluto side by side.' },
    prenatal: { g: 'Special charts', label: 'New Moon before birth', two: false, ev: null, x: true, outer: 'New Moon', solo: true, d: 'The lunar cycle the client was born into.' },
    localspace: { g: 'Special charts', label: 'Local space compass', two: false, ev: 'where', x: true, d: 'The compass direction of each planet at birth. Used for travel, moving and the home.' },
    dial: { g: 'Special charts', label: '90 degree dial with midpoints', two: false, ev: null, x: true, d: 'The zodiac folded in four, so hard aspects and midpoints stand out.' }
  };
  var HARMONICS = { 2: 'balance and relating', 3: 'ease and enjoyment', 4: 'effort and challenge', 5: 'creativity and style', 6: 'rhythm and support', 7: 'inspiration and calling', 8: 'drive and achievement', 9: 'joy and fulfillment', 10: 'public expression', 12: 'service and devotion' };
  var RETURN_PLANETS = { Mercury: [400, 1], Venus: [620, 1], Mars: [820, 1], Jupiter: [4500, 2], Saturn: [11000, 3] };
  var S = {
    type: 'natal', theme: 'astrolabe', houseSystem: 'P', zodiac: 'tropical', ayanamsa: 'lahiri', nodeType: 'true',
    points: { Chiron: true, NNode: true, SNode: false, Lilith: false, Fortune: false, Vertex: false },
    minor: false, orb: 1, showAspects: true, showDegrees: true, showHouseNums: true, showDetails: true, elementTint: true,
    zodiacColor: 'element', zodiacDeep: false, elemColors: null, houseTint: 'none', planetColor: 'theme', aspectColor: 'theme', aspectWeight: 1, aspectGlyphs: false, layout: 'zodiac', orient: 'asc', planetSet: 'ten', alt: false,
    brand: '', brandTag: '', brandColor: '', showBrand: true, exportSize: 2400
  };
  var places = { p1: null, p2: null, ev: null };
  var lastModel = null, lastSVG = '', lastGrid = '';
  var HOST = { clients: [], brand: '', brandTag: '', brandColor: '', current: null, charts: null, p1Id: null, p2Id: null };
  var LOGO_KEY = 'cds-logo-v1', logoData = '';
  try { logoData = root.localStorage.getItem(LOGO_KEY) || ''; } catch (e) { logoData = ''; }
  var DESIGN_KEYS = ['theme', 'houseSystem', 'zodiac', 'ayanamsa', 'nodeType', 'points', 'minor', 'orb', 'showAspects', 'showDegrees', 'showHouseNums', 'showDetails', 'elementTint', 'zodiacColor', 'zodiacDeep', 'elemColors', 'houseTint', 'planetColor', 'aspectColor', 'aspectWeight', 'aspectGlyphs', 'layout', 'orient', 'planetSet', 'brand', 'brandTag', 'brandColor', 'showBrand', 'exportSize'];

  function $(id) { return doc.getElementById(id); }
  function on(el, ev, fn) { if (el) { el.addEventListener(ev, fn, false); } }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function status(msg, kind) { var s = $('cds-status'); if (s) { s.textContent = msg || ''; s.className = 'cds-status' + (kind ? ' cds-' + kind : ''); } }

  /* ---------- settings memory (design only, never birth data) ---------- */
  var BRAND_KEYS = ['brand', 'brandTag', 'brandColor'];
  function saveSettings() {
    try { var o = {}, i; for (i = 0; i < DESIGN_KEYS.length; i++) { if (HOST.hosted && BRAND_KEYS.indexOf(DESIGN_KEYS[i]) >= 0) { continue; } o[DESIGN_KEYS[i]] = S[DESIGN_KEYS[i]]; } root.localStorage.setItem('cds-settings-v1', JSON.stringify(o)); } catch (e) { }
  }
  function loadSettings() {
    try { var o = JSON.parse(root.localStorage.getItem('cds-settings-v1') || 'null'), k; if (o) { for (k in o) { if (o.hasOwnProperty(k) && DESIGN_KEYS.indexOf(k) >= 0) { S[k] = o[k]; } } } } catch (e) { }
  }

  /* ---------- places ---------- */
  var cityRows = null;
  function cities() {
    if (cityRows) { return cityRows; }
    cityRows = [];
    var C = root.CDS_CITIES; if (!C) { return cityRows; }
    var lines = C.c.split('\n'), i;
    for (i = 0; i < lines.length; i++) {
      var f = lines[i].split('|');
      cityRows.push({ label: f[0], lat: parseFloat(f[1]), lon: parseFloat(f[2]), zone: C.z[parseInt(f[3], 10)], low: f[0].toLowerCase() });
    }
    return cityRows;
  }
  function localSearch(q) {
    q = q.toLowerCase().replace(/\s+/g, ' ').replace(/^\s|\s$/g, '');
    if (q.length < 2) { return []; }
    var rows = cities(), out = [], i;
    for (i = 0; i < rows.length && out.length < 8; i++) { if (rows[i].low.indexOf(q) === 0) { out.push(rows[i]); } }
    for (i = 0; i < rows.length && out.length < 8; i++) { if (rows[i].low.indexOf(q) > 0 && out.indexOf(rows[i]) < 0) { out.push(rows[i]); } }
    return out;
  }
  /* Online place search: GeoNames free web services (commercial use allowed, credit required).
     Set window.CDS_CONFIG = { geonamesUser: 'yourname' } before this block, or edit GEONAMES_USER below. */
  var GEONAMES_USER = '';
  function onlineSearch(q, cb) {
    var user = (root.CDS_CONFIG && root.CDS_CONFIG.geonamesUser) || GEONAMES_USER;
    if (!user) { cb(null); return; }
    var x;
    try { x = new XMLHttpRequest(); } catch (e) { cb(null); return; }
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; try { x.abort(); } catch (e2) { } cb(null); } }, 7000);
    x.onreadystatechange = function () {
      if (x.readyState !== 4 || done) { return; }
      done = true; clearTimeout(timer);
      if (x.status !== 200) { cb(null); return; }
      try {
        var j = JSON.parse(x.responseText), out = [], i;
        var res = j.geonames || [];
        for (i = 0; i < res.length; i++) {
          var r = res[i], tz = r.timezone && r.timezone.timeZoneId;
          if (!tz) { continue; }
          var parts = [r.name];
          if (r.adminName1 && r.adminName1 !== r.name) { parts.push(r.adminName1); }
          if (r.countryName) { parts.push(r.countryName); }
          out.push({ label: parts.join(', '), lat: parseFloat(r.lat), lon: parseFloat(r.lng), zone: tz });
        }
        cb(out);
      } catch (e3) { cb(null); }
    };
    try {
      x.open('GET', 'https://secure.geonames.org/searchJSON?maxRows=10&featureClass=P&style=FULL&orderby=relevance&username=' + encodeURIComponent(user) + '&q=' + encodeURIComponent(q), true);
      x.send();
    } catch (e4) { done = true; clearTimeout(timer); cb(null); }
  }

  function fmtLat(v) { return Math.abs(v).toFixed(3) + '°' + (v >= 0 ? 'N' : 'S'); }
  function fmtLon(v) { return Math.abs(v).toFixed(3) + '°' + (v >= 0 ? 'E' : 'W'); }
  function parseCoord(s, isLat) {
    if (s === undefined || s === null) { return NaN; }
    s = String(s).replace(/^\s+|\s+$/g, '').toUpperCase();
    if (!s) { return NaN; }
    var m = s.match(/^(-?\d+(?:\.\d+)?)$/);
    if (m) { return parseFloat(m[1]); }
    m = s.match(/^(\d+)\s*[°D ]?\s*([NSEW])\s*(\d+(?:\.\d+)?)?/);
    if (m) { var v = parseInt(m[1], 10) + (m[3] ? parseFloat(m[3]) / 60 : 0); return (m[2] === 'S' || m[2] === 'W') ? -v : v; }
    m = s.match(/^(\d+(?:\.\d+)?)\s*[°D ]\s*(\d+(?:\.\d+)?)?\s*'?\s*([NSEW])$/);
    if (m) { var v2 = parseFloat(m[1]) + (m[2] ? parseFloat(m[2]) / 60 : 0); return (m[3] === 'S' || m[3] === 'W') ? -v2 : v2; }
    m = s.match(/^(\d+(?:\.\d+)?)\s*([NSEW])$/);
    if (m) { var v3 = parseFloat(m[1]); return (m[2] === 'S' || m[2] === 'W') ? -v3 : v3; }
    return NaN;
  }
  function validZone(z) { try { new Intl.DateTimeFormat('en-US', { timeZone: z }).format(new Date()); return true; } catch (e) { return false; } }

  function setPlace(slot, pl) {
    places[slot] = pl;
    var box = $('cds-' + slot + '-chosen');
    if (box) {
      if (pl) { box.innerHTML = '<strong>' + esc(pl.label) + '</strong><span>' + esc(fmtLat(pl.lat) + ', ' + fmtLon(pl.lon) + ' | ' + pl.zone) + '</span>'; box.className = 'cds-chosen cds-has'; }
      else { box.innerHTML = '<span>No place chosen yet</span>'; box.className = 'cds-chosen'; }
    }
    if (pl) {
      var la = $('cds-' + slot + '-lat'), lo = $('cds-' + slot + '-lon'), zz = $('cds-' + slot + '-zone');
      if (la) { la.value = pl.lat.toFixed(4); } if (lo) { lo.value = pl.lon.toFixed(4); } if (zz) { zz.value = pl.zone; }
    }
    updateOffsetNote(slot);
  }

  function showResults(slot, list, note) {
    var ul = $('cds-' + slot + '-results'), i;
    if (!ul) { return; }
    ul.innerHTML = '';
    if (!list || !list.length) { ul.innerHTML = note ? '<li class="cds-note-li">' + esc(note) + '</li>' : ''; return; }
    for (i = 0; i < list.length; i++) {
      var li = doc.createElement('li'), b = doc.createElement('button');
      b.type = 'button'; b.className = 'cds-result';
      b.innerHTML = '<strong>' + esc(list[i].label) + '</strong><span>' + esc(fmtLat(list[i].lat) + ', ' + fmtLon(list[i].lon)) + '</span>';
      (function (pl) { on(b, 'click', function () { setPlace(slot, pl); ul.innerHTML = ''; var inp = $('cds-' + slot + '-place'); if (inp) { inp.value = pl.label; } }); })(list[i]);
      li.appendChild(b); ul.appendChild(li);
    }
    if (note) { var n = doc.createElement('li'); n.className = 'cds-note-li'; n.textContent = note; ul.appendChild(n); }
  }

  function wirePlace(slot) {
    var inp = $('cds-' + slot + '-place'), btn = $('cds-' + slot + '-find'), t = null;
    function local() { showResults(slot, localSearch(inp.value)); }
    function online() {
      var q = inp.value;
      if (q.replace(/\s/g, '').length < 2) { return; }
      var loc = localSearch(q);
      showResults(slot, loc, 'Searching more places...');
      onlineSearch(q, function (list) {
        if (list === null) { showResults(slot, loc, loc.length ? 'Showing built-in places. You can also enter coordinates by hand.' : 'No match in the built-in list. Enter coordinates by hand below.'); return; }
        var seen = {}, merged = [], i;
        for (i = 0; i < list.length; i++) { merged.push(list[i]); seen[list[i].label] = 1; }
        for (i = 0; i < loc.length; i++) { if (!seen[loc[i].label]) { merged.push(loc[i]); } }
        showResults(slot, merged.slice(0, 10), merged.length ? 'Place search by GeoNames (geonames.org).' : 'No places found. Try adding the state or country.');
      });
    }
    on(inp, 'input', function () { clearTimeout(t); t = setTimeout(local, 120); });
    on(inp, 'keydown', function (e) { if (e.keyCode === 13) { e.preventDefault(); online(); } });
    on(btn, 'click', online);
    var apply = $('cds-' + slot + '-apply');
    on(apply, 'click', function () {
      var lat = parseCoord($('cds-' + slot + '-lat').value, true), lon = parseCoord($('cds-' + slot + '-lon').value, false), z = $('cds-' + slot + '-zone').value.replace(/^\s+|\s+$/g, '');
      if (isNaN(lat) || lat < -90 || lat > 90) { status('Latitude needs to be between 90 S and 90 N, for example 38.58 or 38N35.', 'warn'); return; }
      if (isNaN(lon) || lon < -180 || lon > 180) { status('Longitude needs to be between 180 W and 180 E, for example -121.49 or 121W29.', 'warn'); return; }
      if (!validZone(z)) { status('That time zone name was not recognized. Use a name like America/Los_Angeles, or fill in the UTC offset instead.', 'warn'); return; }
      setPlace(slot, { label: (inp.value || 'Custom place'), lat: lat, lon: lon, zone: z });
      status('Place set by hand.', 'ok');
    });
    var off = $('cds-' + slot + '-offset');
    on(off, 'input', function () { updateOffsetNote(slot); });
  }

  /* ---------- reading people ---------- */
  function parseOffset(s) {
    s = (s || '').replace(/\s/g, '');
    if (!s) { return null; }
    var m = s.match(/^(?:UTC|GMT)?([+-])(\d{1,2})(?::?(\d{2}))?$/i);
    if (!m) { return NaN; }
    var v = parseInt(m[2], 10) * 60 + (m[3] ? parseInt(m[3], 10) : 0);
    return m[1] === '-' ? -v : v;
  }
  function fmtOffset(min) { var s = min < 0 ? '-' : '+', a = Math.abs(min); return 'UTC' + s + Math.floor(a / 60) + ':' + pad2(a % 60); }

  function readDateTime(slot, needTime) {
    var dv = ($('cds-' + slot + '-date') || {}).value || '';
    var tv = ($('cds-' + slot + '-time') || {}).value || '';
    var unk = $('cds-' + slot + '-unknown') && $('cds-' + slot + '-unknown').checked;
    var m = dv.match(/^(-?\d{1,4})-(\d{1,2})-(\d{1,2})$/);
    if (!m) { return { error: 'date' }; }
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var h = 12, mi = 0;
    if (!unk && needTime !== false) {
      var tm = tv.match(/^(\d{1,2}):(\d{2})/);
      if (!tm) { return { error: 'time' }; }
      h = parseInt(tm[1], 10); mi = parseInt(tm[2], 10);
    }
    return { y: y, mo: mo, d: d, h: h, mi: mi, unknown: !!unk };
  }

  function resolveTime(dt, pl, slot) {
    var offInp = $('cds-' + slot + '-offset'), manual = offInp ? parseOffset(offInp.value) : null;
    if (typeof manual === 'number' && isNaN(manual)) { return { error: 'offset' }; }
    var r = E.localToUTC(dt.y, dt.mo, dt.d, dt.h, dt.mi, pl.zone, manual === null ? undefined : manual);
    var alt = $('cds-' + slot + '-dstalt');
    if (r.ambiguous && alt && alt.checked) { r = { ms: r.alt.ms, offsetMin: r.alt.offsetMin, ambiguous: true, chosenAlt: true, alt: r }; }
    return r;
  }

  function updateOffsetNote(slot) {
    var box = $('cds-' + slot + '-tznote');
    if (!box || !E) { return; }
    var pl = places[slot];
    var dt = readDateTime(slot, true);
    if (!pl || dt.error) { box.innerHTML = ''; return; }
    var r = resolveTime(dt, pl, slot);
    if (r.error) { box.innerHTML = '<span class="cds-warn-t">The UTC offset should look like -7, +5:30 or UTC-8.</span>'; return; }
    var parts = ['Clock time at this place and date: <strong>' + fmtOffset(r.offsetMin) + '</strong>' + (r.manual ? ' (entered by hand)' : '') + '.'];
    if (dt.unknown) { parts.push('Birth time unknown, so a noon chart is drawn without houses or angles. The Moon may be up to about 7° from the position shown.'); }
    if (r.ambiguous) { parts.push('<span class="cds-warn-t">This clock time happened twice that night as the clocks fell back. Using the ' + (r.chosenAlt ? 'second' : 'first') + ' one.</span> <label class="cds-inline"><input type="checkbox" id="cds-' + slot + '-dstalt"' + (r.chosenAlt ? ' checked' : '') + '> Use the second time</label>'); }
    if (r.skipped) { parts.push('<span class="cds-warn-t">This clock time did not exist that day because the clocks sprang forward. Check the birth record.</span>'); }
    var yy = dt.y;
    if (yy < 1970 && !r.manual) { parts.push('For births before 1970, compare this offset with a time-change reference if the place had local war time or unusual clock rules.'); }
    box.innerHTML = parts.join(' ');
    var a2 = $('cds-' + slot + '-dstalt');
    if (a2) { on(a2, 'change', function () { updateOffsetNote(slot); }); }
  }

  function readPerson(slot, label) {
    var dt = readDateTime(slot, true);
    var name = (($('cds-' + slot + '-name') || {}).value || '').replace(/^\s+|\s+$/g, '');
    if (dt.error === 'date') { return { error: label + ': add a birth date.' }; }
    if (dt.error === 'time') { return { error: label + ': add a birth time, or tick "Time unknown".' }; }
    var pl = places[slot];
    if (!pl) { return { error: label + ': choose a birth place from the list, or enter coordinates by hand.' }; }
    var r = resolveTime(dt, pl, slot);
    if (r.error) { return { error: label + ': the UTC offset should look like -7, +5:30 or UTC-8.' }; }
    return { name: name, dt: dt, place: pl, ms: r.ms, offsetMin: r.offsetMin, unknown: dt.unknown };
  }

  function opts(extra) {
    var o = { houseSystem: S.houseSystem, zodiac: S.zodiac, ayanamsa: S.ayanamsa, nodeType: S.nodeType };
    return E.copy(o, extra || {});
  }

  function chartOf(person) {
    var c = E.calcChart(opts({ ms: person.ms, lat: person.place.lat, lon: person.place.lon }));
    if (person.unknown) { c.hasHouses = false; }
    return c;
  }

  /* ---------- formatting ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function localText(ms, zone, offsetMin, unknown) {
    var off = typeof offsetMin === 'number' ? offsetMin : E.zoneOffsetMin(zone, ms);
    var d = new Date(ms + off * 60000);
    var y = d.getUTCFullYear(), h = d.getUTCHours(), mi = d.getUTCMinutes();
    var ampm = h >= 12 ? 'PM' : 'AM', h12 = h % 12 === 0 ? 12 : h % 12;
    var date = d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + y;
    if (unknown) { return date + ', time unknown'; }
    return date + ', ' + h12 + ':' + pad2(mi) + ' ' + ampm + ' (' + fmtOffset(off) + ')';
  }
  function hsName(k) { var i; for (i = 0; i < E.HOUSE_SYSTEMS.length; i++) { if (E.HOUSE_SYSTEMS[i].key === k) { return E.HOUSE_SYSTEMS[i].name; } } return k; }
  function ayName(k) { var i; for (i = 0; i < E.AYANAMSAS.length; i++) { if (E.AYANAMSAS[i].key === k) { return E.AYANAMSAS[i].name; } } return k; }
  function settingsLine(chart) {
    var z = S.zodiac === 'sidereal' ? 'Sidereal, ' + ayName(S.ayanamsa) : 'Tropical';
    return chart && chart.hasHouses !== false ? hsName(chart.houseSystem) + ' houses | ' + z : z;
  }

  function livePlanets(c) { var out = [], i; if (c.points.Earth) { out.push('Earth'); } for (i = 0; i < (S.planetSet === 'seven' ? 7 : PLANETS.length); i++) { if (c.points[PLANETS[i]]) { out.push(PLANETS[i]); } } return out; }
  function keysFor(chart, withAngles) {
    var k = livePlanets(chart), i;
    for (i = 0; i < EXTRA.length; i++) { if (S.points[EXTRA[i]] && chart.points[EXTRA[i]]) { if ((EXTRA[i] === 'Fortune' || EXTRA[i] === 'Spirit' || EXTRA[i] === 'Vertex') && chart.hasHouses === false) { continue; } k.push(EXTRA[i]); } }
    if (withAngles && chart.hasHouses !== false) { k.push('ASC'); k.push('MC'); }
    return k;
  }
  function aspectKeys() {
    var a = ['conj', 'opp', 'tri', 'sq', 'sex'];
    if (S.minor) { a = a.concat(['qx', 'ssq', 'semsq', 'ssx', 'qnt', 'bqnt']); }
    return a;
  }

  /* ---------- building the chart model ---------- */
  function buildModel() {
    var t = TYPES[S.type], p2, model = {};
    if (t.noPerson) { return momentModel(); }
    var p1 = readPerson('p1', 'Birth details');
    if (p1.error) { return { error: p1.error }; }
    var name1 = p1.name || 'Client';
    var natal = chartOf(p1);
    var tl = [{ t: name1, big: true }, { t: t.label }, { t: localText(p1.ms, p1.place.zone, p1.offsetMin, p1.unknown) }, { t: p1.place.label }];
    var tr = [{ t: settingsLine(natal) }, { t: fmtLat(p1.place.lat) + ', ' + fmtLon(p1.place.lon) }];
    var bl = null;
    var br = null, inner = natal, outer = null, aspects;
    if (natal.houseNote) { tr.push({ t: natal.houseNote }); }
    if (t.x) { return extModel(t, p1, natal, tl, tr); }

    if (t.two) {
      p2 = readPerson('p2', 'Second person');
      if (p2.error) { return { error: p2.error }; }
      var name2 = p2.name || 'Second person';
      var c2 = chartOf(p2);
      tl[0] = { t: name1 + ' and ' + name2, big: true };
      tl.splice(2, 2, { t: name1 + ': ' + localText(p1.ms, p1.place.zone, p1.offsetMin, p1.unknown) }, { t: name2 + ': ' + localText(p2.ms, p2.place.zone, p2.offsetMin, p2.unknown) });
      if (S.type === 'synastry') { outer = c2; br = [{ t: 'Inner wheel: ' + name1 }, { t: 'Outer wheel: ' + name2 }]; }
      else if (S.type === 'composite') {
        inner = E.composite(natal, c2, opts());
        if (p1.unknown || p2.unknown) { inner.hasHouses = false; }
        br = [{ t: 'Midpoint composite' }];
      } else {
        inner = E.davison(natal, c2, opts());
        if (p1.unknown || p2.unknown) { inner.hasHouses = false; }
        br = [{ t: 'Davison: ' + localText(inner.ms, 'UTC', 0, false).replace('(UTC+0:00)', 'UT') }, { t: fmtLat(inner.lat) + ', ' + fmtLon(inner.lon) }];
      }
    } else if (t.ev) {
      var ev = readEvent(t.ev, p1);
      if (ev.error) { return { error: ev.error }; }
      if (S.type === 'transits') {
        outer = E.calcChart(opts({ ms: ev.ms, lat: ev.place.lat, lon: ev.place.lon }));
        br = [{ t: 'Outer wheel: transits' }, { t: localText(ev.ms, ev.place.zone) }, { t: ev.place.label }];
      } else if (S.type === 'progressions') {
        outer = E.progressed(natal, ev.ms, opts({ lat: p1.place.lat, lon: p1.place.lon }));
        br = [{ t: 'Outer wheel: progressed to ' + localText(ev.ms, p1.place.zone, undefined, true).replace(', time unknown', '') }, { t: 'Angles by solar arc in longitude' }];
      } else if (S.type === 'solararc') {
        outer = E.solarArc(natal, ev.ms, opts());
        br = [{ t: 'Outer wheel: solar arc to ' + localText(ev.ms, p1.place.zone, undefined, true).replace(', time unknown', '') }, { t: 'Arc ' + outer.arc.toFixed(2) + '°' }];
      } else if (S.type === 'solarreturn') {
        inner = E.solarReturn(natal, ev.year, opts({ lat: ev.place.lat, lon: ev.place.lon }));
        if (!inner) { return { error: 'The solar return could not be found for that year.' }; }
        tl[1] = { t: 'Solar return ' + ev.year };
        br = [{ t: 'Return moment' }, { t: localText(inner.ms, ev.place.zone) }, { t: ev.place.label }];
        tr = [{ t: settingsLine(inner) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
      } else if (S.type === 'lunarreturn') {
        inner = E.lunarReturn(natal, ev.ms, opts({ lat: ev.place.lat, lon: ev.place.lon }));
        br = [{ t: 'Return moment' }, { t: localText(inner.ms, ev.place.zone) }, { t: ev.place.label }];
        tr = [{ t: settingsLine(inner) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
      } else if (S.type === 'planetreturn') {
        inner = planetReturn(natal, ev.planet, ev.ms, opts({ lat: ev.place.lat, lon: ev.place.lon }));
        if (!inner) { return { error: 'No ' + ev.planet + ' return was found near that date. Try a different date.' }; }
        tl[1] = { t: ev.planet + ' return' };
        br = [{ t: inner.which + ' ' + ev.planet + ' return' }, { t: localText(inner.ms, ev.place.zone) }, { t: ev.place.label }];
        tr = [{ t: settingsLine(inner) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
      } else if (S.type === 'relocated') {
        if (p1.unknown) { return { error: 'A relocated chart needs a birth time, because only the houses and angles move.' }; }
        inner = E.calcChart(opts({ ms: natal.ms, lat: ev.place.lat, lon: ev.place.lon }));
        tl[1] = { t: 'Relocated chart' };
        br = [{ t: 'Relocated to' }, { t: ev.place.label }];
        tr = [{ t: settingsLine(inner) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
      } else if (S.type === 'harmonic') {
        inner = E.cloneChart(natal); inner.hasHouses = false;
        for (var hk in inner.points) { if (inner.points.hasOwnProperty(hk)) { inner.points[hk].lon = E.norm(inner.points[hk].lon * ev.n); inner.points[hk].speed = 0; inner.points[hk].retro = false; } }
        tl[1] = { t: ord(ev.n) + ' harmonic chart' };
        br = [{ t: 'Theme: ' + (HARMONICS[ev.n] || 'hidden patterns') }, { t: 'Conjunctions are the strongest links' }];
        tr = [{ t: settingsLine(inner).split(' | ').slice(1).join(' | ') || 'Tropical' }];
      }
    } else if (S.type === 'draconic') {
      inner = E.cloneChart(natal);
      var nn = natal.points.NNode.lon, dk, di;
      for (dk in inner.points) { if (inner.points.hasOwnProperty(dk)) { inner.points[dk].lon = E.norm(inner.points[dk].lon - nn); } }
      for (di = 1; di <= 12; di++) { if (inner.cusps[di] !== undefined) { inner.cusps[di] = E.norm(inner.cusps[di] - nn); } }
      tl[1] = { t: 'Draconic chart' };
      br = [{ t: 'Zodiac measured from the North Node' }];
    } else if (S.type === 'helio') {
      inner = helioChart(natal);
      tl[1] = { t: 'Heliocentric chart' };
      br = [{ t: 'Seen from the Sun' }, { t: 'Earth takes the Sun\'s place' }];
      tr = [{ t: settingsLine(inner).split(' | ').slice(1).join(' | ') || 'Tropical' }];
    }

    return finishModel(arrange({ inner: inner, outer: outer, natal: natal, p1: p1, p2: p2, tl: tl, tr: tr, br: br, outerLabel: t.outer, scale: t.scale || 1, outerAngles: S.type === 'synastry' }, t));
  }

  function readEvent(kind, p1) {
    if (kind === 'harmonic') { var hn = parseInt(($('cds-ev-harm') || {}).value, 10); return hn >= 2 && hn <= 360 ? { n: hn } : { error: 'Enter a harmonic number from 2 to 360.' }; }
    if (kind === 'persona') { return { planet: ($('cds-ev-persona') || {}).value || 'Moon' }; }
    var useBirth = kind === 'place' || !p1 ? false : ($('cds-ev-same') ? $('cds-ev-same').checked : true);
    var pl = useBirth ? p1.place : places.ev;
    if (!pl) { return { error: kind === 'place' ? 'Choose the city to relocate to.' : !p1 ? 'Choose a place for this chart.' : 'Choose a location for this chart, or tick "Same as birth place".' }; }
    if (kind === 'place' || kind === 'where') { return { place: pl }; }
    if (kind === 'year') {
      var yr = parseInt(($('cds-ev-year') || {}).value, 10);
      if (isNaN(yr) || yr < 1800 || yr > 2399) { return { error: 'Enter the year of the solar return.' }; }
      return { year: yr, place: pl };
    }
    var dt = readDateTime('ev', kind === 'datetime');
    if (dt.error === 'date') { return { error: 'Add the date for this chart.' }; }
    if (dt.error === 'time') { return { error: 'Add the time for the transits.' }; }
    var r = E.localToUTC(dt.y, dt.mo, dt.d, kind === 'datetime' ? dt.h : 12, kind === 'datetime' ? dt.mi : 0, pl.zone);
    return { ms: r.ms, place: pl, mod: parseInt(($('cds-ev-mod') || {}).value, 10) || 90, planet: kind === 'planet' ? (RETURN_PLANETS[($('cds-ev-planet') || {}).value] ? $('cds-ev-planet').value : 'Saturn') : null };
  }

  /* ---------- v1.7 chart types ---------- */
  var DAYMS = 86400000, TMONTH = 27.321582;
  function ord(n) { var a = n % 100, b = n % 10; return n + (a > 10 && a < 14 ? 'th' : b === 1 ? 'st' : b === 2 ? 'nd' : b === 3 ? 'rd' : 'th'); }
  function rehouse(c, cusps) { var k; for (k in c.points) { if (c.points.hasOwnProperty(k)) { c.points[k].house = E.houseOf(c.points[k].lon, cusps); } } return c; }
  function dayText(ms, zone) { return localText(ms, zone, undefined, true).replace(', time unknown', ''); }
  function atBirthplace(ms, p) { return opts({ ms: ms, lat: p.place.lat, lon: p.place.lon }); }
  /* last New Moon at or before ms */
  function newMoonBefore(ms) { var s = new Date(ms - 31 * DAYMS), a = root.Astronomy.SearchMoonPhase(0, s, 40), last = null, n = 0; while (a && a.date.getTime() <= ms && n++ < 4) { last = a.date.getTime(); a = root.Astronomy.SearchMoonPhase(0, new Date(last + DAYMS), 40); } return last; }
  /* persona chart: the moment in the first year of life when the Sun reaches the planet's birth position */
  function personaChart(natal, key, p) {
    if (key === 'Sun') { return natal; }
    var target = natal.points[key].lon, ms = natal.ms + E.norm(target - natal.points.Sun.lon) / 0.98565 * DAYMS, i;
    for (i = 0; i < 12; i++) { ms += E.diff(target, lonAt('Sun', ms)) / 0.98565 * DAYMS; }
    var c = E.calcChart(atBirthplace(ms, p)); if (p.unknown) { c.hasHouses = false; } return c;
  }
  function harmonicChart(natal, n) { var c = E.cloneChart(natal), k; c.hasHouses = false; for (k in c.points) { if (c.points.hasOwnProperty(k)) { c.points[k].lon = E.norm(c.points[k].lon * n); c.points[k].speed = 0; c.points[k].retro = false; } } return c; }
  function wheelOf(c, title, sub) { var keys = keysFor(c, false); return { title: title, sub: sub, points: c.points, keys: keys, asc: c.hasHouses !== false ? c.points.ASC.lon : 0, cusps: c.hasHouses !== false ? c.cusps : null, aspects: E.findAspects(c.points, c.points, keys, keys, { aspects: aspectKeys(), orbScale: S.orb * 0.8 }) }; }
  function degMin(x) { var m = Math.round(Math.abs(x) * 60); return Math.floor(m / 60) + '\u00b0' + pad2(m % 60) + '\u2032'; }
  function midpointTable(c, keys) {
    var rows = [], i, j, k, body = '';
    for (i = 0; i < keys.length; i++) { for (j = i + 1; j < keys.length; j++) { var m = E.mid(c.points[keys[i]].lon, c.points[keys[j]].lon); for (k = 0; k < keys.length; k++) { if (k === i || k === j) { continue; } var d = E.norm(c.points[keys[k]].lon - m) % 45; if (d > 22.5) { d = 45 - d; } if (d <= 1) { rows.push({ c: keys[k], a: keys[i], b: keys[j], d: d }); } } } }
    rows.sort(function (x, y) { return keys.indexOf(x.c) - keys.indexOf(y.c) || x.d - y.d; });
    for (i = 0; i < rows.length; i++) { body += '<tr><td><b>' + esc(NAMES[rows[i].c]) + '</b></td><td>' + esc(NAMES[rows[i].a] + ' / ' + NAMES[rows[i].b]) + '</td><td class="cds-num">' + degMin(rows[i].d) + '</td></tr>'; }
    return '<h4>Midpoint contacts</h4><p class="cds-small">A planet on the midpoint of two others, or 45\u00b0, 90\u00b0, 135\u00b0 or 180\u00b0 from it, within 1\u00b0. Read the pair as one theme that the planet brings to life.</p><div class="cds-scroll"><table class="cds-table"><thead><tr><th>Planet</th><th>On the midpoint of</th><th>Orb</th></tr></thead><tbody>' + (body || '<tr><td colspan="3">None within 1\u00b0.</td></tr>') + '</tbody></table></div>';
  }
  var COMPASS = ['North', 'North-northeast', 'Northeast', 'East-northeast', 'East', 'East-southeast', 'Southeast', 'South-southeast', 'South', 'South-southwest', 'Southwest', 'West-southwest', 'West', 'West-northwest', 'Northwest', 'North-northwest'];
  function localRows(c, lat, lon) {
    var Ast = root.Astronomy, t = E.astroTime(c.ms), ob = new Ast.Observer(lat, lon, 0), out = [], i, k;
    for (i = 0; i < PLANETS.length; i++) { k = PLANETS[i]; if (S.planetSet === 'seven' && i > 6) { continue; } var q = Ast.Equator(Ast.Body[k], t, ob, true, true), h = Ast.Horizon(t, ob, q.ra, q.dec, null); out.push({ key: k, az: h.azimuth, alt: h.altitude, sign: E.signOf(c.points[k].lon) }); }
    return out;
  }
  function finishModel(o) {
    var inner = o.inner, outer = o.outer, third = o.third, ik = keysFor(inner, false), ok = outer ? keysFor(outer, !!o.outerAngles) : null, tk = third ? keysFor(third, !!o.thirdAngles) : null, aspects, a3 = null;
    var tgt = ik.slice(); if (inner.hasHouses !== false) { tgt.push('ASC'); tgt.push('MC'); }
    if (outer) { aspects = E.findAspects(outer.points, inner.points, ok, tgt, { aspects: aspectKeys(), orbScale: S.orb * (o.scale || 1) }); }
    else { var all = keysFor(inner, true); aspects = E.findAspects(inner.points, inner.points, all, all, { aspects: aspectKeys(), orbScale: S.orb }); }
    if (third) { a3 = E.findAspects(third.points, inner.points, tk, tgt, { aspects: aspectKeys(), orbScale: S.orb * (o.scale3 || o.scale || 1) }); }
    return { inner: inner, outer: outer || null, third: third || null, innerKeys: ik, outerKeys: ok, thirdKeys: tk, aspects: aspects, aspects3: a3, hasHouses: inner.hasHouses !== false, info: { tl: o.tl, tr: o.tr, bl: null, br: o.br }, type: S.type, p1: o.p1, p2: o.p2, natal: o.natal, outerLabel: o.outerLabel, thirdLabel: o.thirdLabel, graphic: o.graphic || null, extra: o.extra || '', realInner: o.realInner };
  }
  /* one wheel or two: the "around the birth chart" and "on its own" switch */
  function arrange(o, t) {
    if (!S.alt) { return o; }
    if (o.outer && !o.third && t.solo) {
      o.inner = o.outer; o.outer = null; if (o.natal.hasHouses === false && S.type !== 'transits') { o.inner.hasHouses = false; }
      rehouse(o.inner, o.inner.cusps); o.br = (o.br || []).map(function (x) { return { t: x.t.replace(/^Outer wheel: /, '').replace(/^./, function (z) { return z.toUpperCase(); }) }; });
    } else if (!o.outer && t.around) {
      o.outer = o.inner; o.inner = o.natal; o.outerAngles = o.outer.hasHouses !== false; rehouse(o.outer, o.natal.cusps); o.outerLabel = (o.tl[1] && o.tl[1].t) || t.label; o.scale = t.aroundScale || 0.45;
      o.br = [{ t: 'Inner wheel: birth chart' }, { t: 'Outer wheel: ' + o.outerLabel }].concat(o.br || []); o.realInner = true;
    }
    return o;
  }
  function extModel(t, p1, natal, tl, tr) {
    var o = { natal: natal, inner: natal, p1: p1, tl: tl, tr: tr, br: null, realInner: true }, ev = null, p2, c2, i, z = p1.place.zone;
    if (t.two) { p2 = readPerson('p2', 'Second person'); if (p2.error) { return { error: p2.error }; } c2 = chartOf(p2); o.p2 = p2; }
    if (t.ev) { ev = readEvent(t.ev, p1); if (ev.error) { return { error: ev.error }; } }
    var age = ev && ev.ms ? (ev.ms - natal.ms) / DAYMS : 0, here = { lat: p1.place.lat, lon: p1.place.lon }, pm, n1 = p1.name || 'Client', n2 = p2 ? p2.name || 'Second person' : '';
    if (ev && ev.ms && age < 0 && ['triwheel', 'progarc', 'tertiary', 'minorprog', 'prognewmoon', 'progcomposite'].indexOf(S.type) >= 0) { return { error: 'Choose a date after the birth date.' }; }
    if (S.type === 'triwheel' || S.type === 'progarc') {
      o.outer = E.progressed(natal, ev.ms, opts(here)); o.outerLabel = 'Progressed'; o.scale = 0.15; o.outerAngles = natal.hasHouses !== false;
      if (S.type === 'triwheel') { o.third = E.calcChart(opts({ ms: ev.ms, lat: ev.place.lat, lon: ev.place.lon })); o.thirdLabel = 'Transits'; o.scale3 = 0.3; }
      else { o.third = E.solarArc(natal, ev.ms, opts()); o.thirdLabel = 'Solar arc'; o.scale3 = 0.15; o.thirdAngles = natal.hasHouses !== false; }
      o.br = [{ t: 'Inner: birth chart' }, { t: 'Middle: progressed' }, { t: 'Outer: ' + o.thirdLabel.toLowerCase() }, { t: S.type === 'triwheel' ? localText(ev.ms, ev.place.zone) : dayText(ev.ms, z) }];
    } else if (S.type === 'tertiary' || S.type === 'minorprog') {
      pm = S.type === 'tertiary' ? natal.ms + age / TMONTH * DAYMS : natal.ms + age / E.YEAR * TMONTH * DAYMS;
      o.outer = E.calcChart(atBirthplace(pm, p1)); if (p1.unknown) { o.outer.hasHouses = false; } rehouse(o.outer, natal.cusps); o.outerLabel = t.outer; o.scale = 0.2; o.outerAngles = !p1.unknown;
      o.br = [{ t: 'Outer wheel: ' + t.outer.toLowerCase() + ' to ' + dayText(ev.ms, z) }, { t: S.type === 'tertiary' ? 'One day of motion for each lunar month of life' : 'One lunar month of motion for each year of life' }];
    } else if (S.type === 'prenatal' || S.type === 'prognewmoon') {
      var lim = S.type === 'prenatal' ? natal.ms : natal.ms + age / E.YEAR * DAYMS, nm = newMoonBefore(lim);
      if (!nm) { return { error: 'The New Moon could not be found for that date.' }; }
      o.outer = E.calcChart(atBirthplace(nm, p1)); rehouse(o.outer, natal.cusps); o.outerLabel = 'New Moon'; o.scale = 0.45; o.outerAngles = false;
      var nmT = 'New Moon at ' + E.fmtDeg(o.outer.points.Sun.lon).text;
      if (S.type === 'prenatal') { o.br = [{ t: 'Outer wheel: last New Moon before birth' }, { t: localText(nm, z) }, { t: nmT }]; }
      else { var real = natal.ms + (nm - natal.ms) * E.YEAR; o.br = [{ t: 'Outer wheel: current progressed New Moon' }, { t: nm >= natal.ms ? 'Began about ' + dayText(real, z) : 'The cycle began before birth, on ' + dayText(nm, z) }, { t: nmT }]; }
    } else if (S.type === 'lunaropp') {
      var half = E.cloneChart(natal); half.points.Moon.lon = E.norm(half.points.Moon.lon + 180);
      o.inner = E.lunarReturn(half, ev.ms, opts({ lat: ev.place.lat, lon: ev.place.lon })); tl[1] = { t: 'Lunar opposition' };
      o.br = [{ t: 'The Moon opposite its birth position' }, { t: localText(o.inner.ms, ev.place.zone) }, { t: ev.place.label }];
      o.tr = [{ t: settingsLine(o.inner) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
    } else if (S.type === 'persona') {
      o.inner = personaChart(natal, ev.planet, p1); tl[1] = { t: ev.planet + ' persona chart' };
      o.br = [{ t: 'The Sun reaches natal ' + ev.planet }, { t: localText(o.inner.ms, z) }];
    } else if (S.type === 'personas9') {
      var pw = []; for (i = 1; i < 10; i++) { var pc = personaChart(natal, PLANETS[i], p1); pw.push(wheelOf(pc, PLANETS[i] + ' persona', dayText(pc.ms, z))); }
      o.graphic = { kind: 'nine', title: 'Nine persona charts', wheels: pw };
    } else if (S.type === 'harmonics9') {
      var hw = []; for (i = 2; i < 11; i++) { hw.push(wheelOf(harmonicChart(natal, i), ord(i) + ' harmonic', HARMONICS[i] || '')); }
      o.graphic = { kind: 'nine', title: 'Harmonic charts, 2nd to 10th', wheels: hw };
    } else if (S.type === 'dial') {
      var dk = keysFor(natal, true).filter(function (k) { return k !== 'SNode'; }); o.graphic = { kind: 'dial', points: natal.points, keys: dk }; o.extra = midpointTable(natal, dk); o.br = null;
    } else if (S.type === 'localspace') {
      if (p1.unknown) { return { error: 'A local space chart needs a birth time, because the compass directions turn with the day.' }; }
      var rows = localRows(natal, ev.place.lat, ev.place.lon), rh = ''; o.graphic = { kind: 'local', rows: rows };
      rows.forEach(function (r) { rh += '<tr><td><b>' + esc(r.key) + '</b></td><td>' + COMPASS[Math.round(r.az / 22.5) % 16] + '</td><td class="cds-num">' + r.az.toFixed(1) + '\u00b0</td><td class="cds-num">' + degMin(r.alt) + (r.alt >= 0 ? ' above' : ' below') + '</td></tr>'; });
      o.extra = '<h4>Compass directions from ' + esc(ev.place.label) + '</h4><p class="cds-small">Bearing is counted from north through east. Height is above or below the horizon at the moment of birth.</p><div class="cds-scroll"><table class="cds-table"><thead><tr><th>Planet</th><th>Direction</th><th>Bearing</th><th>Height</th></tr></thead><tbody>' + rh + '</tbody></table></div>';
      o.tr = [{ t: 'Directions seen from' }, { t: ev.place.label }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }];
    } else if (S.type === 'ephemeris') {
      var times = [], ser = {}, mv = S.planetSet === 'seven' ? ['Sun', 'Mars', 'Jupiter', 'Saturn'] : ['Sun', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'], mo = [], t0 = ev.ms, d0 = new Date(t0);
      for (i = 0; i <= 183; i++) { times.push(t0 + i * 2 * DAYMS); }
      var sl = mv.map(function (k) { return { key: k, fast: k === 'Sun' || k === 'Mars', v: times.map(function (x) { return lonAt(k, x); }) }; });
      for (i = 0; i < 14; i++) { var md = new Date(Date.UTC(2000, 0, 1)); md.setUTCFullYear(d0.getUTCFullYear(), d0.getUTCMonth() + i, 1); mo.push({ t: md.getTime(), l: MONTHS[md.getUTCMonth()] + (md.getUTCMonth() === 0 || i < 2 ? ' ' + md.getUTCFullYear() : '') }); }
      var nk = livePlanets(natal); if (natal.hasHouses !== false) { nk = nk.concat(['ASC', 'MC']); }
      o.graphic = { kind: 'ephem', mod: ev.mod, times: times, series: sl, months: mo, natal: nk.map(function (k) { return { key: k, lon: natal.points[k].lon }; }) };
      o.br = [{ t: 'One year from ' + dayText(t0, z) }, { t: ev.mod === 90 ? '90\u00b0 scale: conjunctions, squares, oppositions' : ev.mod === 30 ? '30\u00b0 scale: every aspect in multiples of 30\u00b0' : ev.mod === 45 ? '45\u00b0 scale: all hard aspects, major and minor' : 'Full zodiac: conjunctions only' }];
      o.extra = '<p class="cds-small">For exact dates, open the Timeline tab.</p>';
    } else if (S.type === 'compnatals') {
      o.inner = E.composite(natal, c2, opts()); if (p1.unknown || p2.unknown) { o.inner.hasHouses = false; }
      o.outer = natal; o.third = c2; o.outerLabel = n1; o.thirdLabel = n2; o.scale = 0.5; o.realInner = false;
      tl[0] = { t: n1 + ' and ' + n2, big: true }; tl.length = 2; o.br = [{ t: 'Inner: midpoint composite' }, { t: 'Middle: ' + n1 }, { t: 'Outer: ' + n2 }];
      o.outer = rehouse(E.cloneChart(natal), o.inner.cusps); o.third = rehouse(E.cloneChart(c2), o.inner.cusps);
    } else if (S.type === 'progcomposite') {
      if (ev.ms < c2.ms) { return { error: 'Choose a date after both birth dates.' }; }
      var q1 = E.progressed(natal, ev.ms, opts(here)), q2 = E.progressed(c2, ev.ms, opts({ lat: p2.place.lat, lon: p2.place.lon }));
      o.inner = E.composite(q1, q2, opts()); if (p1.unknown || p2.unknown) { o.inner.hasHouses = false; } o.realInner = false; o.natal = E.composite(natal, c2, opts()); if (p1.unknown || p2.unknown) { o.natal.hasHouses = false; }
      tl[0] = { t: n1 + ' and ' + n2, big: true }; tl.length = 2; o.br = [{ t: 'Midpoints of both progressed charts' }, { t: 'Progressed to ' + dayText(ev.ms, z) }];
    }
    o = arrange(o, t);
    if (S.type === 'progcomposite' && S.alt && o.br) { o.br[0] = { t: 'Inner wheel: composite chart' }; o.realInner = false; }
    return finishModel(o);
  }
  /* ready-made looks */
  var LOOKS = {
    rainbow: ['Color wheel', { theme: 'colorwheel', zodiacColor: 'wheel', zodiacDeep: false, elementTint: true, layout: 'zodiac', planetColor: 'theme', aspectColor: 'theme', houseTint: 'none', aspectGlyphs: false }],
    painter: ['Painter\'s wheel', { theme: 'colorwheel', zodiacColor: 'painter', zodiacDeep: true, elementTint: true, layout: 'zodiac', planetColor: 'theme', aspectColor: 'each', houseTint: 'none', aspectGlyphs: false }],
    full: ['Full color', { theme: 'colorwheel', zodiacColor: 'wheel', zodiacDeep: true, elementTint: true, layout: 'zodiac', planetColor: 'own', aspectColor: 'each', houseTint: 'house', aspectGlyphs: false }],
    housewheel: ['House wheel', { theme: 'classic', zodiacColor: 'element', zodiacDeep: false, elementTint: true, layout: 'houses', planetColor: 'sign', aspectColor: 'single', houseTint: 'none', aspectGlyphs: true }],
    traditional: ['Traditional seven', { theme: 'manuscript', zodiacColor: 'element', zodiacDeep: false, elementTint: true, layout: 'zodiac', planetColor: 'theme', aspectColor: 'theme', houseTint: 'none', aspectGlyphs: false, planetSet: 'seven', houseSystem: 'W', minor: false }],
    teaching: ['Teaching chart', { theme: 'pastel', zodiacColor: 'element', zodiacDeep: true, elementTint: true, layout: 'zodiac', planetColor: 'own', aspectColor: 'each', houseTint: 'angular', aspectGlyphs: true, aspectWeight: 1.5 }]
  };
  var NEW_DEFAULTS = { zodiacColor: 'element', zodiacDeep: false, elemColors: null, houseTint: 'none', planetColor: 'theme', aspectColor: 'theme', aspectWeight: 1, aspectGlyphs: false, layout: 'zodiac', orient: 'asc', planetSet: 'ten', alt: false };
  var houseBefore = '';
  function pickTheme(k) {
    var was = R.THEMES[S.theme] || {}, now = R.THEMES[k]; if (!now) { return; }
    if (now.pal) { S.zodiacColor = now.pal; } else if (was.pal && S.zodiacColor === was.pal) { S.zodiacColor = 'element'; }
    S.theme = k;
  }
  function paletteButtons() {
    var box = $('cds-pals'), k, h = ''; if (!box) { return; }
    for (k in R.PALETTES) { if (R.PALETTES.hasOwnProperty(k)) {
      var b = R.baseColors(k, R.THEMES[S.theme] || R.THEMES.astrolabe, S.elemColors), g = b.map(function (c, i) { return c + ' ' + i * 30 + 'deg ' + (i + 1) * 30 + 'deg'; }).join(',');
      h += '<button type="button" class="cds-theme" data-pal="' + k + '" aria-pressed="' + (S.zodiacColor === k) + '"><span class="cds-sw" style="background:conic-gradient(' + g + ')"></span>' + esc(R.PALETTES[k]) + '</button>'; } }
    box.innerHTML = h; $('cds-owncolors').hidden = S.zodiacColor !== 'own';
  }
  function syncExtUI() {
    if (!$('cds-pals')) { return; }
    paletteButtons();
    $('cds-opt-deep').checked = !!S.zodiacDeep; $('cds-opt-aglyph').checked = !!S.aspectGlyphs; $('cds-housetint').value = S.houseTint; $('cds-pcolor').value = S.planetColor; $('cds-acolor').value = S.aspectColor; $('cds-aweight').value = String(S.aspectWeight); $('cds-layout').value = S.layout; $('cds-orient').value = S.orient; $('cds-pset').value = S.planetSet;
    ['fire', 'earth', 'air', 'water'].forEach(function (e) { $('cds-own-' + e).value = (S.elemColors || R.OWN_ELEM)[e]; });
  }
  function wireExt() {
    var looks = $('cds-looks'), k, b;
    for (k in LOOKS) { if (LOOKS.hasOwnProperty(k)) { b = doc.createElement('button'); b.type = 'button'; b.className = 'cds-chip'; b.setAttribute('data-look', k); b.textContent = LOOKS[k][0]; looks.appendChild(b); } }
    on(looks, 'click', function (e) { var l = e.target.getAttribute('data-look'), x, d; if (!l) { return; } d = LOOKS[l][1]; if (S.planetSet === 'seven' && !d.planetSet) { S.planetSet = 'ten'; if (houseBefore) { S.houseSystem = houseBefore; } } if (d.houseSystem && S.planetSet !== 'seven') { houseBefore = S.houseSystem; } S.aspectWeight = 1; for (x in d) { if (d.hasOwnProperty(x)) { S[x] = d[x]; } } syncDesignUI(); saveSettings(); redraw(); status(l === 'traditional' ? 'Traditional seven: Whole Sign houses, Sun to Saturn.' : LOOKS[l][0] + ' applied.', 'ok'); });
    on($('cds-pals'), 'click', function (e) { var t = e.target; while (t && t !== this && !t.getAttribute('data-pal')) { t = t.parentNode; } if (t && t !== this) { S.zodiacColor = t.getAttribute('data-pal'); S.elementTint = true; syncDesignUI(); saveSettings(); redraw(); } });
    function sel(id, key, num) { on($(id), 'change', function () { S[key] = num ? parseFloat(this.value) : this.value; saveSettings(); redraw(); if (key === 'layout' && S.layout === 'houses' && lastModel && !lastModel.hasHouses) { status('The house wheel needs a birth time and place.', 'warn'); } }); }
    sel('cds-housetint', 'houseTint'); sel('cds-pcolor', 'planetColor'); sel('cds-acolor', 'aspectColor'); sel('cds-aweight', 'aspectWeight', true); sel('cds-layout', 'layout'); sel('cds-orient', 'orient'); sel('cds-pset', 'planetSet');
    on($('cds-opt-deep'), 'change', function () { S.zodiacDeep = this.checked; saveSettings(); redraw(); }); on($('cds-opt-aglyph'), 'change', function () { S.aspectGlyphs = this.checked; saveSettings(); redraw(); });
    ['fire', 'earth', 'air', 'water'].forEach(function (el) { on($('cds-own-' + el), 'input', function () { S.elemColors = E.copy(S.elemColors || R.OWN_ELEM, {}); S.elemColors[el] = this.value; paletteButtons(); saveSettings(); redraw(); }); });
    on($('cds-alt'), 'change', function () { S.alt = this.checked; redraw(); });
  }

  /* ---------- extra chart types ---------- */
  function siderealOff(t) { return S.zodiac === 'sidereal' ? E.ayanamsa(S.ayanamsa || 'lahiri', t) : 0; }
  function lonAt(key, ms) { var t = E.astroTime(ms); return E.norm(E.bodyLon(key, t) - siderealOff(t)); }
  /* the planet's return closest before the date (or the next one if none yet), first exact pass of that return */
  function planetReturn(natal, key, ms, o) {
    var cfg = RETURN_PLANETS[key] || RETURN_PLANETS.Saturn, win = cfg[0] * 86400000, step = cfg[1] * 86400000, target = natal.points[key].lon;
    function scan(t0, t1) {
      var out = [], t = t0, prev = E.diff(lonAt(key, t), target), cur, lo, hi, i;
      while (t < t1) {
        cur = E.diff(lonAt(key, Math.min(t + step, t1)), target);
        if (prev <= 0 && cur > 0 && cur - prev < 90) {
          lo = t; hi = Math.min(t + step, t1);
          for (i = 0; i < 50; i++) { var m = (lo + hi) / 2; if (E.diff(lonAt(key, m), target) <= 0) { lo = m; } else { hi = m; } }
          out.push((lo + hi) / 2);
        }
        prev = cur; t += step;
      }
      return out;
    }
    var hits = scan(Math.max(ms - win, natal.ms + 30 * 86400000), ms), which = 'Most recent', hit, i;
    if (hits.length) {
      hit = hits[hits.length - 1];
      for (i = hits.length - 1; i > 0; i--) { if (hits[i] - hits[i - 1] < win * 0.35) { hit = hits[i - 1]; } else { break; } }
    } else {
      hits = scan(ms, ms + win); which = 'Next';
      if (!hits.length) { return null; }
      hit = hits[0];
    }
    var c = E.calcChart(E.copy(o, { ms: hit }));
    c.which = which;
    return c;
  }
  function helioChart(natal) {
    var Ast = root.Astronomy, c = E.cloneChart(natal), keep = ['ASC', 'MC', 'DSC', 'IC'], pts = {}, i, k;
    for (i = 0; i < keep.length; i++) { if (c.points[keep[i]]) { pts[keep[i]] = c.points[keep[i]]; } }
    var list = ['Earth', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    function hl(key, ms) { var t = E.astroTime(ms); return E.norm(Ast.Ecliptic(Ast.HelioVector(Ast.Body[key], t)).elon - siderealOff(t)); }
    for (i = 0; i < list.length; i++) { k = list[i]; var sp = E.diff(hl(k, natal.ms + 43200000), hl(k, natal.ms - 43200000)); pts[k] = { lon: hl(k, natal.ms), speed: sp, retro: false, house: 0 }; }
    c.points = pts; c.hasHouses = false;
    return c;
  }
  function momentModel() {
    var ev = readEvent('datetime', null);
    if (ev.error) { return { error: ev.error }; }
    var c = E.calcChart(opts({ ms: ev.ms, lat: ev.place.lat, lon: ev.place.lon }));
    var name = (($('cds-ev-name') || {}).value || '').replace(/^\s+|\s+$/g, '') || 'Chart of the moment';
    var keys = keysFor(c, false), all = keysFor(c, true);
    return { inner: c, outer: null, innerKeys: keys, outerKeys: null, aspects: E.findAspects(c.points, c.points, all, all, { aspects: aspectKeys(), orbScale: S.orb }), hasHouses: true,
      info: { tl: [{ t: name, big: true }, { t: 'Any moment' }, { t: localText(ev.ms, ev.place.zone) }, { t: ev.place.label }], tr: [{ t: settingsLine(c) }, { t: fmtLat(ev.place.lat) + ', ' + fmtLon(ev.place.lon) }], bl: null, br: null },
      type: 'moment', p1: null, p2: null, natal: c };
  }

  /* ---------- sky now (empty state) ---------- */
  function skyNowModel() {
    var c = E.calcChart(opts({ ms: Date.now(), lat: 0, lon: 0 }));
    c.hasHouses = false;
    var keys = keysFor(c, false);
    return { inner: c, outer: null, innerKeys: keys, outerKeys: null, aspects: E.findAspects(c.points, c.points, keys, keys, { aspects: aspectKeys(), orbScale: S.orb }), hasHouses: false, info: { tl: [{ t: 'The sky right now', big: true }, { t: localText(Date.now(), 'UTC', -new Date().getTimezoneOffset()) }], tr: [{ t: settingsLine(null) }], bl: null, br: [{ t: 'Add birth details to draw a client chart' }] }, sky: true };
  }

  /* ---------- drawing ---------- */
  function brandOpts() {
    if (!S.showBrand || (!S.brand && !logoData)) { return null; }
    var col = /^#[0-9a-fA-F]{6}$/.test(S.brandColor || '') ? S.brandColor : '';
    return { name: S.brand, tag: S.brandTag, color: col, logo: logoData };
  }
  function wheelOpts() { return { theme: S.theme, showAspects: S.showAspects, showDegrees: S.showDegrees, showHouseNums: S.showHouseNums, showDetails: S.showDetails, elementTint: S.elementTint, zodiacColor: S.zodiacColor, zodiacDeep: S.zodiacDeep, elemColors: S.elemColors, houseTint: S.houseTint, planetColor: S.planetColor, aspectColor: S.aspectColor, aspectWeight: S.aspectWeight, aspectGlyphs: S.aspectGlyphs, layout: S.layout, orient: S.orient, brand: brandOpts() }; }

  function draw(model) {
    lastModel = model;
    lastSVG = R.wheel(model, wheelOpts());
    $('cds-figure').innerHTML = lastSVG;
    var svg = $('cds-figure').firstChild;
    if (svg && svg.setAttribute) {
      var vb = (svg.getAttribute('viewBox') || '0 0 1000 1000').split(' ');
      $('cds-figure').style.aspectRatio = vb[2] + ' / ' + vb[3];
      svg.removeAttribute('width'); svg.removeAttribute('height'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Chart wheel');
    }
    lastGrid = R.grid(model, wheelOpts());
    if (model.third) { lastGrid = '<p class="cds-small">' + esc(model.outerLabel) + ' to the inner wheel</p>' + lastGrid + '<p class="cds-small">' + esc(model.thirdLabel) + ' to the inner wheel</p>' + R.grid({ outer: model.third, outerKeys: model.thirdKeys, innerKeys: model.innerKeys, inner: model.inner, hasHouses: model.hasHouses, aspects: model.aspects3 }, E.copy(wheelOpts(), { third: true })); }
    renderTables(model);
    renderFileBox();
    if (rcVisible()) { rcNow(); rcSyncCursor(); }
    var cap = $('cds-caption');
    if (cap) { cap.textContent = model.sky ? 'The sky right now, without houses. Add birth details to draw a client chart.' : (model.info.tl[0].t + ' | ' + TYPES[model.type].label); }
  }

  function redraw() { if (lastModel) { if (lastModel.sky) { draw(skyNowModel()); } else { var m = buildModel(); if (!m.error) { draw(m); } else { draw(lastModel); } } } }

  function calculate() {
    var m;
    try { m = buildModel(); } catch (e) { status('Something went wrong while calculating: ' + e.message, 'warn'); return; }
    if (m.error) { status(m.error, 'warn'); return; }
    draw(m);
    status('Chart drawn.', 'ok');
    var fig = $('cds-stage');
    if (fig && fig.getBoundingClientRect && fig.getBoundingClientRect().top < -40) { try { fig.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e2) { fig.scrollIntoView(); } }
  }

  /* ---------- tables ---------- */
  function elementOf(lon) { return ['Fire', 'Earth', 'Air', 'Water'][E.signOf(lon) % 4]; }
  function modalityOf(lon) { return ['Cardinal', 'Fixed', 'Mutable'][E.signOf(lon) % 3]; }

  function posRows(chart, keys, hasH) {
    var h = '', i, T = R.THEMES[S.theme], gcol, PC = R.signColors(T, wheelOpts());
    for (i = 0; i < keys.length; i++) {
      var k = keys[i], p = chart.points[k];
      if (!p) { continue; }
      var d = E.fmtDeg(p.lon);
      gcol = R.planetInk(k, T, wheelOpts(), d.sign, PC);
      h += '<tr><td class="cds-gcell">' + R.glyphSVG(k, 20, gcol) + ' ' + esc(NAMES[k] || k) + '</td><td class="cds-num">' + R.glyphSVG(E.SIGNS[d.sign], 15, T.signInk[['fire', 'earth', 'air', 'water'][d.sign % 4]]) + ' ' + d.deg + '°' + pad2(d.min) + '′ ' + esc(d.signName) + '</td><td class="cds-num">' + (hasH ? p.house : '') + '</td><td>' + (p.retro ? 'Rx' : '') + '</td></tr>';
    }
    return h;
  }

  function renderTables(model) {
    var hasH = model.hasHouses, inner = model.inner, h = '';
    var head = '<thead><tr><th>Point</th><th>Position</th><th>House</th><th>Rx</th></tr></thead>';
    var innerTitle = model.sky ? 'The sky right now' : (model.outer ? 'Inner wheel' : 'Positions');
    var ik = model.innerKeys.slice(); if (hasH) { ik.push('ASC'); ik.push('MC'); }
    h += '<h4>' + esc(innerTitle) + '</h4><div class="cds-scroll"><table class="cds-table">' + head + '<tbody>' + posRows(inner, ik, hasH) + '</tbody></table></div>';
    if (model.outer) {
      h += '<h4>Outer wheel: ' + esc(model.outerLabel || TYPES[model.type].outer) + '</h4><div class="cds-scroll"><table class="cds-table">' + head + '<tbody>' + posRows(model.outer, model.outerKeys, hasH) + '</tbody></table></div>';
      if (model.third) { h += '<h4>Outermost wheel: ' + esc(model.thirdLabel) + '</h4><div class="cds-scroll"><table class="cds-table">' + head + '<tbody>' + posRows(model.third, model.thirdKeys, hasH) + '</tbody></table></div>'; }
      h += '<p class="cds-small">House numbers for the outer wheel show where those points fall in the inner chart.</p>';
    }
    $('cds-out-positions').innerHTML = (model.extra || '') + h;

    /* aspects */
    var a = model.aspects, rows = '', i;
    if (model.third) { a = a.map(function (y) { return E.copy(y, { from: model.outerLabel }); }).concat(model.aspects3.map(function (y) { return E.copy(y, { from: model.thirdLabel }); })); }
    for (i = 0; i < a.length; i++) {
      var x = a[i], om = Math.round(x.orb * 60);
      rows += '<tr><td>' + esc((x.from ? x.from + ': ' : '') + (NAMES[x.a] || x.a) + ' ' + x.name.toLowerCase() + ' ' + (NAMES[x.b] || x.b)) + '</td><td class="cds-num">' + Math.floor(om / 60) + '°' + pad2(om % 60) + '′</td><td>' + (x.applying === true ? 'Applying' : (x.applying === false ? 'Separating' : '')) + '</td></tr>';
    }
    $('cds-out-aspects').innerHTML = '<div class="cds-gridwrap">' + lastGrid + '</div><p class="cds-small">Hard aspects, soft aspects and minor aspects follow the colors of the chart design. a = applying, s = separating.</p><div class="cds-scroll"><table class="cds-table"><thead><tr><th>Aspect</th><th>Orb</th><th>Phase</th></tr></thead><tbody>' + (rows || '<tr><td colspan="3">No aspects within the current orbs.</td></tr>') + '</tbody></table></div>';

    /* houses */
    if (hasH) {
      var hr = '';
      for (i = 1; i <= 12; i++) { var cd = E.fmtDeg(inner.cusps[i]); hr += '<tr><td>House ' + i + '</td><td class="cds-num">' + cd.deg + '°' + pad2(cd.min) + '′ ' + esc(cd.signName) + '</td></tr>'; }
      $('cds-out-houses').innerHTML = '<p class="cds-small">' + esc(hsName(inner.houseSystem) + ' house cusps' + (inner.houseNote ? '. ' + inner.houseNote : '')) + '</p><div class="cds-scroll"><table class="cds-table"><thead><tr><th>Cusp</th><th>Position</th></tr></thead><tbody>' + hr + '</tbody></table></div>';
    } else {
      $('cds-out-houses').innerHTML = '<p class="cds-small">Houses need a known birth time and place.</p>';
    }

    /* balance and patterns */
    $('cds-out-balance').innerHTML = balanceHTML(inner, hasH, model);
    $('cds-out-dignity').innerHTML = dgHTML(inner, hasH, model);
    $('cds-out-decl').innerHTML = dcHTML(inner, model);
  }

  function bar(label, n, total) {
    var pct = total ? Math.round(n / total * 100) : 0;
    return '<div class="cds-bar"><span class="cds-bar-l">' + esc(label) + '</span><span class="cds-bar-t"><span style="width:' + pct + '%"></span></span><span class="cds-bar-n">' + n + '</span></div>';
  }

  function balanceHTML(c, hasH, model) {
    var el = { Fire: 0, Earth: 0, Air: 0, Water: 0 }, mo = { Cardinal: 0, Fixed: 0, Mutable: 0 }, i, k;
    var hemi = { above: 0, below: 0, east: 0, west: 0 };
    var PL = livePlanets(c);
    for (i = 0; i < PL.length; i++) {
      var p = c.points[PL[i]];
      el[elementOf(p.lon)]++; mo[modalityOf(p.lon)]++;
      if (hasH) { if (p.house >= 7) { hemi.above++; } else { hemi.below++; } if (p.house >= 10 || p.house <= 3) { hemi.east++; } else { hemi.west++; } }
    }
    var h = '<div class="cds-bal"><div><h4>Elements</h4>';
    for (k in el) { if (el.hasOwnProperty(k)) { h += bar(k, el[k], 10); } }
    h += '</div><div><h4>Modalities</h4>';
    for (k in mo) { if (mo.hasOwnProperty(k)) { h += bar(k, mo[k], 10); } }
    h += '</div>';
    if (hasH) { h += '<div><h4>Hemispheres</h4>' + bar('Above horizon', hemi.above, 10) + bar('Below horizon', hemi.below, 10) + bar('Eastern', hemi.east, 10) + bar('Western', hemi.west, 10) + '</div>'; }
    h += '</div>';
    var phase = c.points.Moon && c.points.Sun ? E.norm(c.points.Moon.lon - c.points.Sun.lon) : null;
    var phases = ['New Moon', 'Crescent', 'First Quarter', 'Gibbous', 'Full Moon', 'Disseminating', 'Last Quarter', 'Balsamic'];
    var notes = phase === null ? ['Seen from the Sun: Earth takes the Sun\'s place, and there is no Moon or nodes.'] : ['Lunar phase: <strong>' + phases[Math.floor(phase / 45)] + '</strong> (Moon ' + Math.round(phase) + '° ahead of the Sun)'];
    if (hasH) {
      var ascSign = E.signOf(c.points.ASC.lon);
      var trad = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'][ascSign];
      var modern = { 7: 'Pluto', 10: 'Uranus', 11: 'Neptune' }[ascSign];
      notes.push('Chart ruler: <strong>' + trad + '</strong>' + (modern ? ' (modern co-ruler ' + modern + ')' : '') + ', in ' + E.fmtDeg(c.points[trad].lon).signName + ', house ' + c.points[trad].house);
      notes.push(c.dayChart ? 'Sect: day chart (Sun above the horizon)' : 'Sect: night chart (Sun below the horizon)');
    }
    var pats = patterns(c, model);
    h += '<h4>Notes</h4><ul class="cds-list">' + notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>';
    h += '<h4>Aspect patterns</h4>' + (pats.length ? '<ul class="cds-list">' + pats.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '<p class="cds-small">No major patterns (stellium, grand trine, T-square, grand cross, yod or kite) within the current orbs.</p>');
    return h;
  }

  function patterns(c, model) {
    var out = [], i, j, k, l;
    var keys = livePlanets(c);
    if (S.points.Chiron && c.points.Chiron) { keys.push('Chiron'); }
    var asp = model.outer ? E.findAspects(c.points, c.points, keys, keys, { aspects: ['opp', 'tri', 'sq', 'sex', 'qx'], orbScale: S.orb }) : model.aspects;
    var has = {};
    for (i = 0; i < asp.length; i++) { has[asp[i].a + '|' + asp[i].b + '|' + asp[i].type] = 1; has[asp[i].b + '|' + asp[i].a + '|' + asp[i].type] = 1; }
    function A(a, b, t) { return !!has[a + '|' + b + '|' + t]; }
    function N(a) { return NAMES[a] || a; }
    /* stelliums by sign and by house */
    var bySign = {}, byHouse = {};
    var PL2 = livePlanets(c);
    for (i = 0; i < PL2.length; i++) {
      var p = c.points[PL2[i]], s = E.SIGNS[E.signOf(p.lon)];
      (bySign[s] = bySign[s] || []).push(PL2[i]);
      if (model.hasHouses) { (byHouse[p.house] = byHouse[p.house] || []).push(PL2[i]); }
    }
    for (k in bySign) { if (bySign.hasOwnProperty(k) && bySign[k].length >= 3) { out.push('Stellium in ' + k + ': ' + bySign[k].map(N).join(', ')); } }
    for (k in byHouse) { if (byHouse.hasOwnProperty(k) && byHouse[k].length >= 3) { out.push('Stellium in house ' + k + ': ' + byHouse[k].map(N).join(', ')); } }
    var n = keys.length;
    for (i = 0; i < n; i++) {
      for (j = i + 1; j < n; j++) {
        for (k = j + 1; k < n; k++) {
          var a = keys[i], b = keys[j], d = keys[k];
          if (A(a, b, 'tri') && A(b, d, 'tri') && A(a, d, 'tri')) {
            out.push('Grand trine: ' + [a, b, d].map(N).join(', '));
            for (l = 0; l < n; l++) { var e = keys[l]; if (e === a || e === b || e === d) { continue; } if ((A(e, a, 'opp') && A(e, b, 'sex') && A(e, d, 'sex')) || (A(e, b, 'opp') && A(e, a, 'sex') && A(e, d, 'sex')) || (A(e, d, 'opp') && A(e, a, 'sex') && A(e, b, 'sex'))) { out.push('Kite: ' + [a, b, d, e].map(N).join(', ')); } }
          }
          var tr = [[a, b, d], [a, d, b], [b, d, a]], m;
          for (m = 0; m < 3; m++) { var x = tr[m]; if (A(x[0], x[1], 'opp') && A(x[2], x[0], 'sq') && A(x[2], x[1], 'sq')) { out.push('T-square: ' + N(x[0]) + ' opposite ' + N(x[1]) + ', apex ' + N(x[2])); } }
          for (m = 0; m < 3; m++) { var y = tr[m]; if (A(y[0], y[1], 'sex') && A(y[2], y[0], 'qx') && A(y[2], y[1], 'qx')) { out.push('Yod: ' + N(y[0]) + ' sextile ' + N(y[1]) + ', apex ' + N(y[2])); } }
        }
      }
    }
    for (i = 0; i < n; i++) { for (j = i + 1; j < n; j++) { if (!A(keys[i], keys[j], 'opp')) { continue; } for (k = 0; k < n; k++) { for (l = k + 1; l < n; l++) { if (k === i || k === j || l === i || l === j || !A(keys[k], keys[l], 'opp')) { continue; } if (A(keys[i], keys[k], 'sq') && A(keys[i], keys[l], 'sq') && A(keys[j], keys[k], 'sq') && A(keys[j], keys[l], 'sq') && i < k) { out.push('Grand cross: ' + [keys[i], keys[j], keys[k], keys[l]].map(N).join(', ')); } } } } }
    var seen = {}, uniq = [];
    for (i = 0; i < out.length; i++) { if (!seen[out[i]]) { seen[out[i]] = 1; uniq.push(out[i]); } }
    return uniq;
  }

  /* ---------- export ---------- */
  var fontCache = {};
  var FONT_URL = {
    astrolabe: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:wght@400;600&display=swap',
    modern: 'https://fonts.googleapis.com/css2?family=Jost:wght@400;600;700&display=swap',
    print: 'https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;600;700&display=swap',
    starlight: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:wght@400;600&display=swap',
    manuscript: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:wght@400;600&display=swap',
    jewel: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:wght@400;600&display=swap'
  };
  function get(url, type, cb) {
    var x;
    try { x = new XMLHttpRequest(); x.open('GET', url, true); if (type) { x.responseType = type; } } catch (e) { cb(null); return; }
    var t = setTimeout(function () { try { x.abort(); } catch (e2) { } cb(null); cb = function () { }; }, 6000);
    x.onload = function () { clearTimeout(t); cb(x.status === 200 ? (type ? x.response : x.responseText) : null); };
    x.onerror = function () { clearTimeout(t); cb(null); };
    try { x.send(); } catch (e3) { clearTimeout(t); cb(null); }
  }
  function b64(buf) { var s = '', a = new Uint8Array(buf), i, CH = 0x8000; for (i = 0; i < a.length; i += CH) { s += String.fromCharCode.apply(null, a.subarray(i, i + CH)); } return root.btoa(s); }
  function fontCSS(theme, cb) {
    var url = FONT_URL[theme];
    if (!url) { cb(''); return; }
    if (fontCache[theme] !== undefined) { cb(fontCache[theme]); return; }
    get(url, null, function (css) {
      if (!css) { fontCache[theme] = ''; cb(''); return; }
      var blocks = css.split('@font-face'), keep = [], i;
      for (i = 1; i < blocks.length; i++) { if (/U\+0000-00FF/.test(blocks[i])) { keep.push('@font-face' + blocks[i].replace(/\}[\s\S]*$/, '}')); } }
      var left = keep.length, out = keep.slice();
      if (!left) { fontCache[theme] = ''; cb(''); return; }
      keep.forEach(function (blk, idx) {
        var m = blk.match(/url\(([^)]+)\)/);
        if (!m) { if (--left === 0) { fontCache[theme] = out.join('\n'); cb(fontCache[theme]); } return; }
        get(m[1], 'arraybuffer', function (buf) {
          if (buf) { out[idx] = blk.replace(m[1], 'data:font/woff2;base64,' + b64(buf)); } else { out[idx] = ''; }
          if (--left === 0) { fontCache[theme] = out.join('\n'); cb(fontCache[theme]); }
        });
      });
    });
  }
  function svgWithFonts(svg, cb) {
    fontCSS(S.theme, function (css) {
      if (!css) { cb(svg); return; }
      cb(svg.replace(/^(<svg[^>]*>)/, '$1<defs><style>' + css + '</style></defs>'));
    });
  }
  function fileBase() {
    var n = lastModel && !lastModel.sky ? lastModel.info.tl[0].t : 'sky-now';
    return (n + ' ' + (lastModel ? TYPES[lastModel.type || 'natal'].label : '')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'chart';
  }
  function trigger(href, name) {
    try { var a = doc.createElement('a'); a.href = href; a.download = name; a.rel = 'noopener'; doc.body.appendChild(a); a.click(); setTimeout(function () { doc.body.removeChild(a); }, 400); } catch (e) { }
  }
  function openModal(title, html) {
    var m = $('cds-modal');
    $('cds-modal-title').textContent = title;
    $('cds-modal-body').innerHTML = html;
    m.hidden = false; m.setAttribute('aria-hidden', 'false');
    var c = $('cds-modal-close'); if (c) { c.focus(); }
  }
  function closeModal() { var m = $('cds-modal'); m.hidden = true; m.setAttribute('aria-hidden', 'true'); }

  function exportPNG() {
    if (!lastSVG) { return; }
    status('Preparing image...', '');
    svgWithFonts(lastSVG, function (svg) {
      var size = parseInt(S.exportSize, 10) || 2400;
      var img = new Image();
      img.onload = function () {
        try {
          var vh = parseFloat((svg.match(/viewBox="0 0 1000 (\d+)"/) || [0, '1000'])[1]) || 1000, hgt = Math.round(size * vh / 1000);
          var cv = doc.createElement('canvas'); cv.width = size; cv.height = hgt;
          var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, size, hgt);
          var url = cv.toDataURL('image/png');
          trigger(url, fileBase() + '.png');
          openModal('Chart image ready', '<p class="cds-small">Your download should start. On iPad or iPhone, press and hold the image and choose Save to Photos or Share.</p><img class="cds-modal-img" alt="Chart image" src="' + url + '">');
          status('Image ready (' + size + ' px wide).', 'ok');
        } catch (e) { status('The image could not be made in this browser. Try the SVG export instead.', 'warn'); }
      };
      img.onerror = function () { status('The image could not be made in this browser. Try the SVG export instead.', 'warn'); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  function exportSVG() {
    if (!lastSVG) { return; }
    svgWithFonts(lastSVG, function (svg) {
      var blob, url;
      try { blob = new Blob([svg], { type: 'image/svg+xml' }); url = URL.createObjectURL(blob); trigger(url, fileBase() + '.svg'); } catch (e) { }
      openModal('Chart as SVG', '<p class="cds-small">SVG scales to any size for printing, slides and design apps. If the download did not start, copy the code below and save it as a .svg file.</p><button type="button" class="cds-btn cds-btn-q" id="cds-copy-svg">Copy SVG code</button><textarea class="cds-code" readonly id="cds-svg-code"></textarea>');
      $('cds-svg-code').value = svg;
      on($('cds-copy-svg'), 'click', function () { copyText(svg, 'SVG code copied.'); });
    });
  }
  function copyText(t, msg) {
    function fallback() {
      var ta = doc.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy'); status(msg, 'ok'); } catch (e) { status('Copy was blocked by the browser.', 'warn'); }
      doc.body.removeChild(ta);
    }
    try { if (root.navigator.clipboard && root.navigator.clipboard.writeText) { root.navigator.clipboard.writeText(t).then(function () { status(msg, 'ok'); }, fallback); return; } } catch (e) { }
    fallback();
  }
  function positionsText() {
    if (!lastModel) { return ''; }
    var m = lastModel, lines = [], i;
    lines.push(m.info.tl.map(function (l) { return l.t; }).join(' | '));
    function add(ch, keys, title) {
      lines.push(''); lines.push(title);
      for (i = 0; i < keys.length; i++) { var p = ch.points[keys[i]]; if (!p) { continue; } var d = E.fmtDeg(p.lon); lines.push((NAMES[keys[i]] || keys[i]) + ': ' + d.deg + '°' + pad2(d.min) + '′ ' + d.signName + (m.hasHouses ? ', house ' + p.house : '') + (p.retro ? ', retrograde' : '')); }
    }
    var ik = m.innerKeys.slice(); if (m.hasHouses) { ik.push('ASC'); ik.push('MC'); }
    add(m.inner, ik, m.outer ? 'Inner wheel' : 'Positions');
    if (m.outer) { add(m.outer, m.outerKeys, 'Outer wheel: ' + (m.outerLabel || TYPES[m.type].outer)); }
    if (m.third) { add(m.third, m.thirdKeys, 'Outermost wheel: ' + m.thirdLabel); }
    lines.push(''); lines.push('Aspects');
    for (i = 0; i < m.aspects.length; i++) { var a = m.aspects[i]; lines.push((NAMES[a.a] || a.a) + ' ' + a.name.toLowerCase() + ' ' + (NAMES[a.b] || a.b) + ' (orb ' + a.orb.toFixed(1) + '°)'); }
    return lines.join('\n');
  }
  function printSheet() {
    if (!lastSVG) { return; }
    var sh = $('cds-print');
    var bo = brandOpts();
    var head = bo ? '<div class="cds-pr-head" style="border-color:' + esc(bo.color || '#16302A') + '">' + (bo.logo ? '<img src="' + bo.logo + '" alt="">' : '') + '<div><b>' + esc(bo.name ? 'Prepared by ' + bo.name : '') + '</b>' + (bo.tag ? '<span>' + esc(bo.tag) + '</span>' : '') + '</div></div>' : '';
    sh.innerHTML = head + '<div class="cds-pr-wheel">' + lastSVG + '</div><div class="cds-pr-tables">' + $('cds-out-positions').innerHTML + '<div class="cds-pr-grid">' + lastGrid + '</div></div>';
    doc.documentElement.className += ' cds-printing';
    var done = function () { doc.documentElement.className = doc.documentElement.className.replace(/\s*cds-printing/g, ''); };
    try { root.addEventListener('afterprint', function h() { done(); root.removeEventListener('afterprint', h); }); } catch (e) { }
    try { root.print(); } catch (e2) { status('Printing is not available here. Use the image or SVG export instead.', 'warn'); }
    setTimeout(done, 60000);
  }

  /* ---------- logo (kept in this browser) ---------- */
  function syncLogoUI() {
    var pv = $('cds-logo-preview'), cl = $('cds-logo-clear');
    if (pv) { pv.innerHTML = logoData ? '<img src="' + logoData + '" alt="Your logo">' : '<span>No logo yet</span>'; }
    if (cl) { cl.hidden = !logoData; }
  }
  function readLogo(file) {
    if (!/^image\//.test(file.type)) { status('Please choose an image file (PNG, JPG or SVG).', 'warn'); return; }
    if (file.size > 5 * 1024 * 1024) { status('That image is larger than 5 MB. Please choose a smaller file.', 'warn'); return; }
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 400, w = img.naturalWidth || img.width || max, h = img.naturalHeight || img.height || max, sc = Math.min(1, max / Math.max(w, h));
        var cv = doc.createElement('canvas'); cv.width = Math.max(1, Math.round(w * sc)); cv.height = Math.max(1, Math.round(h * sc));
        try {
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          logoData = cv.toDataURL('image/png');
          try { root.localStorage.setItem(LOGO_KEY, logoData); } catch (e) { }
          syncLogoUI(); redraw(); status('Logo added. It is saved in this browser.', 'ok');
        } catch (e2) { status('That image could not be used. Try a PNG or JPG.', 'warn'); }
      };
      img.onerror = function () { status('That image could not be read. Try a PNG or JPG.', 'warn'); };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  }

  /* ---------- time stepper ---------- */
  var playTimer = null;
  function stepTarget() {
    var t = S.type;
    if (t === 'solarreturn') { return 'year'; }
    if (TYPES[t].ev && TYPES[t].ev !== 'place' && TYPES[t].ev !== 'where' && TYPES[t].ev !== 'persona' && TYPES[t].ev !== 'harmonic') { return 'ev'; }
    return 'p1';
  }
  function syncStepUI() {
    var tg = stepTarget(), lab = $('cds-step-label'), unit = $('cds-step-unit');
    if (!lab) { return; }
    lab.textContent = tg === 'year' ? 'Step the return year' : (tg === 'ev' ? (S.type === 'transits' ? 'Step the transit date' : 'Step the chart date') : 'Step the birth time');
    if (unit) { unit.disabled = tg === 'year'; if (unit.getAttribute('data-for') !== tg) { unit.value = tg === 'p1' ? 'min' : 'day'; unit.setAttribute('data-for', tg); } }
  }
  function stepBy(dir) {
    var tg = stepTarget();
    if (tg === 'year') {
      var yi = $('cds-ev-year'), yv = parseInt(yi.value, 10);
      if (isNaN(yv)) { yv = new Date().getFullYear(); }
      yi.value = String(Math.max(1800, Math.min(2399, yv + dir)));
      return quietDraw();
    }
    var dEl = $('cds-' + tg + '-date'), tEl = $('cds-' + tg + '-time');
    var m = (dEl.value || '').match(/^(-?\d{1,4})-(\d{1,2})-(\d{1,2})$/);
    if (!m) { status('Add a date first, then step through time.', 'warn'); stopPlay(); return; }
    var unit = $('cds-step-unit').value;
    var unk = tg === 'p1' && $('cds-p1-unknown') && $('cds-p1-unknown').checked;
    if (unk && (unit === 'min' || unit === 'hour')) { status('The birth time is unknown, so step by days or longer.', 'warn'); stopPlay(); return; }
    var tm = (tEl && tEl.value || '12:00').match(/^(\d{1,2}):(\d{2})/) || [0, '12', '00'];
    var dt = new Date(Date.UTC(2000, parseInt(m[2], 10) - 1, parseInt(m[3], 10), parseInt(tm[1], 10), parseInt(tm[2], 10)));
    dt.setUTCFullYear(parseInt(m[1], 10));
    if (unit === 'min') { dt = new Date(dt.getTime() + dir * 600000); }
    else if (unit === 'hour') { dt = new Date(dt.getTime() + dir * 3600000); }
    else if (unit === 'day') { dt = new Date(dt.getTime() + dir * 86400000); }
    else if (unit === 'week') { dt = new Date(dt.getTime() + dir * 7 * 86400000); }
    else if (unit === 'month') { dt.setUTCMonth(dt.getUTCMonth() + dir); }
    else if (unit === 'year') { dt.setUTCFullYear(dt.getUTCFullYear() + dir); }
    var y = dt.getUTCFullYear();
    if (y < 1800 || y > 2399) { status('That date is outside the range this tool calculates (1800 to 2399).', 'warn'); stopPlay(); return; }
    dEl.value = ('000' + y).slice(-4) + '-' + pad2(dt.getUTCMonth() + 1) + '-' + pad2(dt.getUTCDate());
    if (tEl && !(unk)) { tEl.value = pad2(dt.getUTCHours()) + ':' + pad2(dt.getUTCMinutes()); }
    if (tg === 'p1') { updateOffsetNote('p1'); }
    quietDraw();
  }
  function quietDraw() {
    var m;
    try { m = buildModel(); } catch (e) { status('Something went wrong while calculating: ' + e.message, 'warn'); stopPlay(); return; }
    if (m.error) { status(m.error, 'warn'); stopPlay(); return; }
    draw(m);
    var tg = stepTarget(), when = tg === 'year' ? ('Year ' + $('cds-ev-year').value) : ($('cds-' + tg + '-date').value + ($('cds-' + tg + '-time') && $('cds-' + tg + '-time').value && !(tg === 'p1' && $('cds-p1-unknown').checked) ? ' ' + $('cds-' + tg + '-time').value : ''));
    status('Showing ' + when + '.', 'ok');
  }
  function startPlay() {
    var b = $('cds-play');
    if (b) { b.textContent = 'Pause'; b.setAttribute('aria-pressed', 'true'); }
    stepBy(1);
    playTimer = setInterval(function () { stepBy(1); }, 600);
  }
  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    var b = $('cds-play');
    if (b) { b.textContent = 'Play'; b.setAttribute('aria-pressed', 'false'); }
  }

  /* ---------- saved clients (Practitioner Center) ---------- */
  function fillClientPickers() {
    var slots = ['p1', 'p2'], i, j;
    for (i = 0; i < slots.length; i++) {
      var sel = $('cds-' + slots[i] + '-client'), wrap = $('cds-' + slots[i] + '-pickwrap');
      if (!sel || !wrap) { continue; }
      sel.innerHTML = '<option value="">Choose a saved client</option>';
      for (j = 0; j < HOST.clients.length; j++) {
        var c = HOST.clients[j], o = doc.createElement('option');
        o.value = String(j); o.textContent = c.name || ('Client ' + (j + 1)); sel.appendChild(o);
      }
      wrap.hidden = !HOST.clients.length;
    }
  }
  function loadClient(slot, c) {
    if (!c) { return; }
    if (slot === 'p1') { HOST.p1Id = c.id || null; } else if (slot === 'p2') { HOST.p2Id = c.id || null; }
    var setv = function (id, v) { var e = $('cds-' + slot + '-' + id); if (e) { e.value = v; } };
    setv('name', c.name || '');
    if (c.y && c.mo && c.d) { setv('date', (c.y < 1000 ? ('000' + c.y).slice(-4) : c.y) + '-' + pad2(c.mo) + '-' + pad2(c.d)); }
    var unk = $('cds-' + slot + '-unknown'), known = !!c.timeKnown && c.h !== null && c.h !== undefined;
    if (unk) { unk.checked = !known; }
    var tm = $('cds-' + slot + '-time'); if (tm) { tm.disabled = !known; tm.value = known ? pad2(+c.h) + ':' + pad2(+(c.mi || 0)) : ''; }
    setv('offset', '');
    var lat = parseFloat(c.lat), lon = parseFloat(c.lon);
    if (!isNaN(lat) && !isNaN(lon) && c.tz && validZone(c.tz)) {
      setPlace(slot, { label: c.placeLabel || 'Saved birth place', lat: lat, lon: lon, zone: c.tz });
      var pi = $('cds-' + slot + '-place'); if (pi) { pi.value = c.placeLabel || ''; }
    } else { setPlace(slot, null); status('This client file has no saved coordinates. Choose the birth place to finish.', 'warn'); }
    updateOffsetNote(slot);
  }
  function configure(o) {
    o = o || {};
    HOST.clients = o.clients || [];
    var b = o.brand || '';
    if (typeof b === 'string') { HOST.brand = b; } else { HOST.brand = b.name || ''; HOST.brandTag = b.tagline || ''; HOST.brandColor = b.color || ''; }
    HOST.current = o.current || null;
    if (o.charts) { HOST.charts = o.charts; }
    if (o.practitionerId) {
      HOST.hosted = true;
      var key = 'cds-logo-v1:' + o.practitionerId;
      if (LOGO_KEY !== key) { LOGO_KEY = key; try { logoData = root.localStorage.getItem(LOGO_KEY) || ''; } catch (e) { logoData = ''; } }
    }
    if ($('cds-root') && $('cds-root').getAttribute('data-ready')) { fillClientPickers(); }
  }
  function clearAll() {
    stopPlay();
    places.p1 = null; places.p2 = null; places.ev = null;
    lastModel = null; lastSVG = ''; lastGrid = '';
    S.brand = ''; S.brandTag = ''; S.brandColor = ''; logoData = ''; LOGO_KEY = 'cds-logo-v1'; HOST.hosted = false;
    HOST.clients = []; HOST.current = null; HOST.charts = null; HOST.p1Id = null; HOST.p2Id = null; fileCache = {};
    tlClear(); rcClear(); if ($('cds-rc-out')) { $('cds-rc-out').innerHTML = ''; rcRenderEvents(); rcNow(); }
  }

  /* ---------- saved charts in client files (Practitioner Center) ---------- */
  var fileCache = {}, confirmDel = null;
  var DESIGN_SAVE = ['type', 'houseSystem', 'zodiac', 'ayanamsa', 'nodeType', 'points', 'minor', 'orb', 'theme', 'showAspects', 'showDegrees', 'showHouseNums', 'showDetails', 'elementTint', 'zodiacColor', 'zodiacDeep', 'elemColors', 'houseTint', 'planetColor', 'aspectColor', 'aspectWeight', 'aspectGlyphs', 'layout', 'orient', 'planetSet', 'alt'];
  function clientById(id) { var i; for (i = 0; i < HOST.clients.length; i++) { if (String(HOST.clients[i].id) === String(id)) { return HOST.clients[i]; } } return null; }
  function personSnapshot(slot) {
    return { name: ($('cds-' + slot + '-name') || {}).value || '', date: ($('cds-' + slot + '-date') || {}).value || '', time: ($('cds-' + slot + '-time') || {}).value || '',
      unknown: !!($('cds-' + slot + '-unknown') && $('cds-' + slot + '-unknown').checked), offset: ($('cds-' + slot + '-offset') || {}).value || '', place: places[slot] };
  }
  function sameAsClient(snap, c) {
    if (!c || !snap.place) { return false; }
    var known = !!c.timeKnown && c.h !== null && c.h !== undefined;
    var d = (c.y < 1000 ? ('000' + c.y).slice(-4) : c.y) + '-' + pad2(c.mo) + '-' + pad2(c.d);
    if (snap.date !== d || snap.unknown === known || snap.offset) { return false; }
    if (known && snap.time !== pad2(+c.h) + ':' + pad2(+(c.mi || 0))) { return false; }
    return Math.abs(snap.place.lat - c.lat) < 1e-4 && Math.abs(snap.place.lon - c.lon) < 1e-4 && snap.place.zone === c.tz;
  }
  function currentRecord() {
    var set = {}, i;
    for (i = 0; i < DESIGN_SAVE.length; i++) { set[DESIGN_SAVE[i]] = JSON.parse(JSON.stringify(S[DESIGN_SAVE[i]])); }
    var p1c = clientById(HOST.p1Id), p1 = personSnapshot('p1');
    set.p1 = sameAsClient(p1, p1c) ? null : p1;
    if (TYPES[S.type].two) { var p2c = clientById(HOST.p2Id), p2 = personSnapshot('p2'); set.p2Id = p2c && sameAsClient(p2, p2c) ? p2c.id : null; set.p2 = set.p2Id ? null : p2; }
    if (TYPES[S.type].ev) { set.ev = { date: $('cds-ev-date').value, time: $('cds-ev-time').value, year: $('cds-ev-year').value, same: $('cds-ev-same').checked, place: places.ev, planet: $('cds-ev-planet').value, harm: $('cds-ev-harm').value, persona: $('cds-ev-persona').value, mod: $('cds-ev-mod').value, name: $('cds-ev-name').value }; }
    if (RC.events.length) { set.rect = { events: JSON.parse(JSON.stringify(RC.events)), win: RC.win, key: RC.key }; }
    return set;
  }
  function autoTitle() {
    var t = TYPES[S.type].label, ev = TYPES[S.type].ev;
    if (RC.events.length && !TYPES[S.type].noPerson) { return 'Rectification case | ' + (($('cds-p1-time') || {}).value || 'time unknown'); }
    if (ev === 'year') { return t + ' ' + $('cds-ev-year').value; }
    if (ev === 'planet') { return $('cds-ev-planet').value + ' return | ' + $('cds-ev-date').value; }
    if (ev === 'place') { return 'Relocated to ' + (places.ev ? places.ev.label : 'another city'); }
    if (ev === 'harmonic') { return ord(parseInt($('cds-ev-harm').value, 10) || 5) + ' harmonic chart'; }
    if (ev === 'persona') { return $('cds-ev-persona').value + ' persona chart'; }
    if (ev === 'where') { return t; }
    if (TYPES[S.type].two && ev) { return t + ' with ' + (($('cds-p2-name') || {}).value || 'second person') + ' | ' + $('cds-ev-date').value; }
    if (TYPES[S.type].noPerson) { return ($('cds-ev-name').value || 'Chart of the moment') + ' | ' + $('cds-ev-date').value; }
    if (ev) { return t + ' | ' + $('cds-ev-date').value; }
    if (TYPES[S.type].two) { return t + ' with ' + (($('cds-p2-name') || {}).value || 'second person'); }
    return t;
  }
  function renderFileBox() {
    var box = $('cds-filebox');
    if (!box) { return; }
    if (!HOST.charts) { box.hidden = true; return; }
    box.hidden = false;
    var c = clientById(HOST.p1Id), head = $('cds-file-head'), list = $('cds-file-list'), form = $('cds-file-form');
    if (!c) {
      head.textContent = 'Client file';
      form.hidden = true;
      list.innerHTML = '<p class="cds-small">Choose a saved client under Birth details to save charts to their file.</p>';
      return;
    }
    head.textContent = c.name + ': saved charts';
    form.hidden = false;
    var t = $('cds-file-title'); if (t && !t.value) { t.placeholder = autoTitle(); }
    var rows = fileCache[c.id];
    if (!rows) { list.innerHTML = '<p class="cds-small">Loading saved charts\u2026</p>'; loadFile(c.id); return; }
    if (rows.error) { list.innerHTML = '<p class="cds-small cds-warn-t">' + esc(rows.error) + '</p>'; return; }
    if (!rows.length) { list.innerHTML = '<p class="cds-small">No saved charts for ' + esc(c.name) + ' yet.</p>'; return; }
    var h = '<ul class="cds-saved">', i;
    for (i = 0; i < rows.length; i++) {
      var r = rows[i], wd = r.updated_at ? new Date(r.updated_at) : null, when = wd && !isNaN(wd.getTime()) ? wd.getDate() + ' ' + MONTHS[wd.getMonth()] + ' ' + wd.getFullYear() : '';
      h += '<li><div><b>' + esc(r.title || TYPES[r.chart_type] && TYPES[r.chart_type].label || 'Chart') + '</b><span>' + esc((TYPES[r.settings && r.settings.type] || TYPES[r.chart_type] || { label: r.chart_type }).label + (when ? ' | saved ' + when : '')) + '</span>' + (r.note ? '<em>' + esc(r.note) + '</em>' : '') + '</div>' +
        '<button type="button" class="cds-btn cds-btn-q" data-open="' + esc(r.id) + '">Open</button>' +
        '<button type="button" class="cds-btn cds-btn-q cds-del" data-del="' + esc(r.id) + '">' + (confirmDel === String(r.id) ? 'Confirm delete' : 'Delete') + '</button></li>';
    }
    list.innerHTML = h + '</ul>';
  }
  function friendly(err) {
    var m = (err && (err.message || err.details)) || String(err || '');
    if (/pc_charts|relation|does not exist|schema cache/i.test(m)) { return 'Saved charts are not switched on yet. Risa is finishing the setup.'; }
    return 'Could not reach your saved charts: ' + m;
  }
  function loadFile(cid) {
    HOST.charts.list(cid).then(function (rows) { fileCache[cid] = rows || []; renderFileBox(); }, function (e) { fileCache[cid] = { error: friendly(e) }; renderFileBox(); });
  }
  function saveToFile() {
    var c = clientById(HOST.p1Id);
    if (!c || !HOST.charts) { return; }
    if (!lastModel || lastModel.sky) { status('Draw the chart first, then save it.', 'warn'); return; }
    var rec = { client_id: c.id, title: ($('cds-file-title').value || '').replace(/^\s+|\s+$/g, '') || autoTitle(), chart_type: S.type, settings: currentRecord(), note: ($('cds-file-note').value || '').slice(0, 2000) };
    var btn = $('cds-file-save'); btn.disabled = true;
    HOST.charts.save(rec).then(null, function (e) { if (TYPES[S.type].x && /check constraint|violates|invalid input value/i.test((e && (e.message || e.details)) || '')) { rec.chart_type = 'natal'; return HOST.charts.save(rec); } throw e; }).then(function () {
      btn.disabled = false; $('cds-file-title').value = ''; $('cds-file-note').value = '';
      status('Saved to ' + c.name + '\u2019s file.', 'ok'); loadFile(c.id);
    }, function (e) { btn.disabled = false; status(friendly(e), 'warn'); });
  }
  function openSaved(id) {
    var c = clientById(HOST.p1Id), rows = c && fileCache[c.id], rec = null, i;
    if (!rows || rows.error) { return; }
    for (i = 0; i < rows.length; i++) { if (String(rows[i].id) === String(id)) { rec = rows[i]; } }
    if (!rec) { return; }
    var st = rec.settings || {}, k;
    for (i = 0; i < DESIGN_SAVE.length; i++) { k = DESIGN_SAVE[i]; if (st.hasOwnProperty(k)) { S[k] = st[k]; } else if (NEW_DEFAULTS.hasOwnProperty(k)) { S[k] = NEW_DEFAULTS[k]; } }
    S.type = TYPES[st.type] ? st.type : TYPES[rec.chart_type] ? rec.chart_type : 'natal';
    loadClient('p1', c);
    if (st.p1) { applySnapshot('p1', st.p1); }
    if (TYPES[S.type].two) {
      var p2c = st.p2Id ? clientById(st.p2Id) : null;
      if (p2c) { loadClient('p2', p2c); } else if (st.p2) { HOST.p2Id = null; applySnapshot('p2', st.p2); }
    }
    if (st.ev) {
      $('cds-ev-date').value = st.ev.date || ''; $('cds-ev-time').value = st.ev.time || ''; $('cds-ev-year').value = st.ev.year || '';
      $('cds-ev-same').checked = st.ev.same !== false; setPlace('ev', st.ev.place || null);
      if (st.ev.planet) { $('cds-ev-planet').value = st.ev.planet; } if (st.ev.harm) { $('cds-ev-harm').value = st.ev.harm; } if (st.ev.persona) { $('cds-ev-persona').value = st.ev.persona; } if (st.ev.mod) { $('cds-ev-mod').value = st.ev.mod; } if (st.ev.name) { $('cds-ev-name').value = st.ev.name; }
    }
    rcRestore(st.rect || null);
    syncTypeUI(); syncDesignUI();
    calculate();
    status('Opened "' + (rec.title || 'saved chart') + '".', 'ok');
  }
  function applySnapshot(slot, sn) {
    var setv = function (id, v) { var e = $('cds-' + slot + '-' + id); if (e) { e.value = v || ''; } };
    setv('name', sn.name); setv('date', sn.date); setv('time', sn.time); setv('offset', sn.offset);
    var u = $('cds-' + slot + '-unknown'); if (u) { u.checked = !!sn.unknown; }
    var tm = $('cds-' + slot + '-time'); if (tm) { tm.disabled = !!sn.unknown; }
    setPlace(slot, sn.place || null);
  }
  function deleteSaved(id) {
    var c = clientById(HOST.p1Id);
    if (!c) { return; }
    if (confirmDel !== String(id)) { confirmDel = String(id); renderFileBox(); return; }
    confirmDel = null;
    HOST.charts.remove(id).then(function () { status('Saved chart deleted.', 'ok'); loadFile(c.id); }, function (e) { status(friendly(e), 'warn'); });
  }

  /* ---------- rectification lab ---------- */
  var RC = { events: [], win: 60, key: 'naibod', run: 0, res: null, s: null, prep: null, peaks: null, chance: null, center: 0, zone: '', manualOff: null, held: null, busy: false };
  var RC_SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var RC_PREC = { day: 'Exact day', month: 'Month and year', year: 'Year only' };
  function rcEN() { return root.CDS_RECT_ENGINE; }
  function rcTypes() { return root.CDS_RECT_TYPES || []; }
  function rcType(id) { var L = rcTypes(), i; for (i = 0; i < L.length; i++) { if (L[i].id === id) { return L[i]; } } return L[L.length - 1] || { id: 'other', n: 'Other', ang: ['ASC', 'MC', 'DSC', 'IC'], pl: [], h: [] }; }
  function rcEvMs(e) { var p = e.date.split('-'); if (e.prec === 'year') { return Date.UTC(+p[0], 6, 2, 12); } if (e.prec === 'month') { return Date.UTC(+p[0], +p[1] - 1, 15, 12); } return Date.UTC(+p[0], +p[1] - 1, +p[2], 12); }
  function rcEvDate(e) { var p = e.date.split('-'); return e.prec === 'year' ? p[0] : e.prec === 'month' ? MONTHS[+p[1] - 1] + ' ' + p[0] : (+p[2]) + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0]; }
  function rcEvLabel(e) { return (e.note ? e.note : rcType(e.type).n) + ', ' + rcEvDate(e); }
  function rcUsed(hold) { var out = [], i; for (i = 0; i < RC.events.length; i++) { var e = RC.events[i]; if (!!e.hold === !!hold) { out.push({ ms: rcEvMs(e), prec: e.prec, typeObj: rcType(e.type), src: e }); } } return out; }
  function rcOff(ms) { return RC.manualOff !== null ? RC.manualOff : E.zoneOffsetMin(RC.zone, ms); }
  function rcClock(ms, withDate, offMin) {
    var d = new Date(ms + (typeof offMin === 'number' ? offMin : rcOff(ms)) * 60000), h = d.getUTCHours(), mi = d.getUTCMinutes();
    var t = (h % 12 === 0 ? 12 : h % 12) + ':' + pad2(mi) + ' ' + (h >= 12 ? 'PM' : 'AM');
    return withDate ? d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + t : t;
  }
  function rcFmt(l) { var d = E.fmtDeg(l); return d.deg + '°' + pad2(d.min) + '′ ' + d.signName; }
  function rcVisible() { var p = $('cds-out-rect'); return !!(p && !p.hidden); }

  function rcRenderEvents() {
    var box = $('cds-rc-list'), cnt = $('cds-rc-count');
    if (cnt) { cnt.textContent = RC.events.length ? ' (' + RC.events.length + ')' : ''; }
    if (!box) { return; }
    if (!RC.events.length) { box.innerHTML = '<p class="cds-small">No events yet. Five to ten dated events spread across many years work best, especially first times (first marriage, first move) and exact dates.</p>'; return; }
    var sorted = RC.events.slice().sort(function (a, b) { return rcEvMs(a) - rcEvMs(b); }), h = '<ul class="cds-saved cds-rc-evs">', i;
    for (i = 0; i < sorted.length; i++) {
      var e = sorted[i], ix = RC.events.indexOf(e);
      h += '<li><div><b>' + esc(e.note || rcType(e.type).n) + '</b><span>' + esc(rcEvDate(e) + ' | ' + RC_PREC[e.prec] + (e.note ? ' | ' + rcType(e.type).n : '')) + '</span>' + (e.hold ? '<em>Held back to check the result</em>' : '') + '</div>' +
        '<button type="button" class="cds-btn cds-btn-q" data-rc-hold="' + ix + '">' + (e.hold ? 'Use in search' : 'Hold back') + '</button>' +
        '<button type="button" class="cds-btn cds-btn-q cds-del" data-rc-del="' + ix + '">Remove</button></li>';
    }
    box.innerHTML = h + '</ul>';
  }
  function rcAdd() {
    var d = ($('cds-rc-date').value || ''), m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) { status('Add the date of the event. For a month or year only, any day in it will do.', 'warn'); return; }
    var e = { type: $('cds-rc-type').value, date: d, prec: $('cds-rc-prec').value, note: ($('cds-rc-note').value || '').replace(/^\s+|\s+$/g, '').slice(0, 120), hold: !!$('cds-rc-hold').checked };
    RC.events.push(e);
    $('cds-rc-note').value = ''; $('cds-rc-hold').checked = false;
    rcRenderEvents(); rcInvalidate();
    status('Event added. ' + RC.events.length + ' in this case.', 'ok');
  }
  function rcInvalidate() { RC.run++; RC.res = null; RC.busy = false; var b = $('cds-rc-run'); if (b) { b.disabled = false; b.textContent = 'Test every time in the window'; } var o = $('cds-rc-out'); if (o) { o.innerHTML = ''; } rcNow(); }

  function rcRun() {
    var EN = rcEN();
    if (!EN) { status('The rectification engine did not load. Refresh the page and try again.', 'warn'); return; }
    if (RC.busy) { return; }
    var p1 = readPerson('p1', 'Birth details');
    if (p1.error) { status(p1.error, 'warn'); return; }
    var used = rcUsed(false);
    if (used.length < 2) { status('Add at least two life events (not held back) before testing.', 'warn'); return; }
    var off = parseOffset(($('cds-p1-offset') || {}).value);
    RC.manualOff = typeof off === 'number' && !isNaN(off) ? off : null;
    RC.zone = p1.place.zone;
    var half = p1.unknown ? 720 : RC.win;
    var step = half <= 30 ? 1 : half <= 120 ? 2 : half <= 240 ? 4 : 6;
    RC.center = p1.ms; RC.lat = p1.place.lat; RC.lon = p1.place.lon; RC.name = p1.name || 'Client';
    var gen = ++RC.run, btn = $('cds-rc-run'), out = $('cds-rc-out');
    RC.busy = true; btn.disabled = true; btn.textContent = 'Testing...';
    out.innerHTML = '<p class="cds-small" id="cds-rc-prog">Setting up the window...</p>';
    setTimeout(function () {
      if (gen !== RC.run) { return; }
      var s = EN.setup({ centerMs: RC.center, halfMin: half, stepMin: step, lat: RC.lat, lon: RC.lon });
      var prep = EN.prepEvents(s, used, RC.center), held = rcUsed(true), hp = held.length ? EN.prepEvents(s, held, RC.center) : [];
      var cs = s.cands, res = [], i = 0, o = { key: RC.key };
      function chunk() {
        if (gen !== RC.run) { return; }
        var stop = Math.min(cs.length, i + 25), j;
        for (; i < stop; i++) {
          var c = cs[i], tot = 0, per = [], hs = 0;
          for (j = 0; j < prep.length; j++) { var sc = EN.scoreEvent(s, c, prep[j], o, false).score; tot += sc; per.push(sc); }
          for (j = 0; j < hp.length; j++) { var hsc = EN.scoreEvent(s, c, hp[j], o, false).score; hs += hsc; per.push(hsc); }
          res.push({ c: c, total: tot, per: per, held: hs });
        }
        var pg = $('cds-rc-prog'); if (pg) { pg.textContent = 'Testing candidate times: ' + i + ' of ' + cs.length; }
        if (i < cs.length) { setTimeout(chunk, 0); return; }
        for (j = 0; j < res.length; j++) { res[j].smooth = (res[Math.max(0, j - 1)].total + 2 * res[j].total + res[Math.min(res.length - 1, j + 1)].total) / 4; }
        RC.s = s; RC.prep = prep; RC.hp = hp; RC.res = res; RC.used = used; RC.heldList = held; RC.half = half; RC.step = step;
        RC.peaks = EN.peaks(res, 3, Math.max(4, step * 4));
        RC.chance = null;
        if (used.length >= 3) { rcChance(gen); } else { rcDone(); }
      }
      chunk();
    }, 30);
  }
  function rcChance(gen) {
    var EN = rcEN(), s = RC.s, cs = s.cands, o = { key: RC.key }, coarse = [], x, y, z;
    for (x = 0; x < cs.length; x += Math.max(1, Math.round(cs.length / 100))) { coarse.push(cs[x]); }
    var real = -1;
    for (y = 0; y < coarse.length; y++) { var e1 = 0; for (z = 0; z < RC.prep.length; z++) { e1 += EN.scoreEvent(s, coarse[y], RC.prep[z], o, false).score; } if (e1 > real) { real = e1; } }
    var maxAge = Math.max(5, (Date.now() - RC.center) / EN.YEAR), runs = 14, done = 0, vals = [], seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    (function one() {
      if (gen !== RC.run) { return; }
      var fake = RC.used.map(function (e) { return { ms: RC.center + (3 + rnd() * Math.max(1, maxAge - 3)) * EN.YEAR, prec: e.prec, typeObj: e.typeObj }; });
      var fp = EN.prepEvents(s, fake, RC.center), m = -1, a, b;
      for (a = 0; a < coarse.length; a++) { var e2 = 0; for (b = 0; b < fp.length; b++) { e2 += EN.scoreEvent(s, coarse[a], fp[b], o, false).score; } if (e2 > m) { m = e2; } }
      vals.push(m); done++;
      var pg = $('cds-rc-prog'); if (pg) { pg.textContent = 'Comparing with random dates: ' + done + ' of ' + runs; }
      if (done < runs) { setTimeout(one, 0); return; }
      var mean = 0, sd = 0, v; for (v = 0; v < vals.length; v++) { mean += vals[v]; } mean /= vals.length;
      for (v = 0; v < vals.length; v++) { sd += (vals[v] - mean) * (vals[v] - mean); } sd = Math.sqrt(sd / (vals.length - 1)) || 0.001;
      var zz = (real - mean) / sd;
      RC.chance = { real: real, mean: mean, z: zz, verdict: zz >= 2 ? 'supported' : zz >= 1 ? 'suggestive' : 'unclear' };
      rcDone();
    })();
  }
  function rcDone() {
    RC.busy = false;
    var b = $('cds-rc-run'); b.disabled = false; b.textContent = 'Test again';
    rcRenderResults();
    status('Tested ' + RC.res.length + ' candidate times.', 'ok');
  }

  function rcSegments() {
    var out = [], cs = RC.s.cands, i, cur = null;
    for (i = 0; i < cs.length; i++) { var v = Math.floor(cs[i].asc / 30); if (!cur || cur.v !== v) { cur = { v: v, a: cs[i].t, b: cs[i].t }; out.push(cur); } else { cur.b = cs[i].t; } }
    for (i = 0; i < out.length - 1; i++) { out[i].b = out[i + 1].a; }
    if (out.length) { out[out.length - 1].b = RC.s.end; }
    return out;
  }
  function rcWheelMs() { return lastModel && lastModel.p1 && !lastModel.sky ? lastModel.p1.ms : null; }
  function rcGraph() {
    var res = RC.res, W = 820, pl = 12, pr = 12, pt = 26, ph = 150, nEv = res[0].per.length, rowH = 16, strip = nEv * rowH, gap = 34;
    var H = pt + ph + gap + 22 + (nEv ? 18 + strip : 0) + 26;
    var mx = 0, mn = 1e9, i, j;
    for (i = 0; i < res.length; i++) { if (res[i].smooth > mx) { mx = res[i].smooth; } if (res[i].smooth < mn) { mn = res[i].smooth; } }
    if (mx - mn < 0.001) { mx = mn + 1; }
    var t0 = RC.s.start, t1 = RC.s.end;
    function X(t) { return pl + (t - t0) / (t1 - t0) * (W - pl - pr); }
    function Y(v) { return pt + (1 - (v - mn) / (mx - mn)) * ph; }
    var s = '<svg class="cds-rc-graph" id="cds-rc-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="How well each candidate birth time fits the life events. Tap to try a time.">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#FBF8F1"/>';
    s += '<text x="' + pl + '" y="16" font-size="13" fill="#5E5747">Fit with the life events (higher is better)</text>';
    var d = '', area = '';
    for (i = 0; i < res.length; i++) { d += (i ? 'L' : 'M') + X(res[i].c.t).toFixed(1) + ' ' + Y(res[i].smooth).toFixed(1); }
    area = d + 'L' + X(res[res.length - 1].c.t).toFixed(1) + ' ' + (pt + ph) + 'L' + X(res[0].c.t).toFixed(1) + ' ' + (pt + ph) + 'Z';
    s += '<path d="' + area + '" fill="#C9E1DD" opacity=".55"/><path d="' + d + '" fill="none" stroke="#0E6058" stroke-width="2.2"/>';
    s += '<line x1="' + pl + '" y1="' + (pt + ph) + '" x2="' + (W - pr) + '" y2="' + (pt + ph) + '" stroke="#D6C9AC"/>';
    var rx = X(RC.center);
    s += '<line x1="' + rx.toFixed(1) + '" y1="' + pt + '" x2="' + rx.toFixed(1) + '" y2="' + (pt + ph) + '" stroke="#8C6A2B" stroke-dasharray="4 4"/><text x="' + (rx + 4).toFixed(1) + '" y="' + (pt + 12) + '" font-size="12" fill="#8C6A2B">time on record</text>';
    for (i = 0; i < RC.peaks.length; i++) { var pk = RC.peaks[i]; s += '<circle cx="' + X(pk.c.t).toFixed(1) + '" cy="' + Y(pk.smooth).toFixed(1) + '" r="9" fill="#4E3F7A"/><text x="' + X(pk.c.t).toFixed(1) + '" y="' + (Y(pk.smooth) + 4.5).toFixed(1) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#fff">' + (i + 1) + '</text>'; }
    var by = pt + ph + 6, segs = rcSegments();
    for (i = 0; i < segs.length; i++) {
      var sg = segs[i], x1 = X(sg.a), x2 = X(sg.b);
      s += '<rect x="' + x1.toFixed(1) + '" y="' + by + '" width="' + Math.max(1, x2 - x1).toFixed(1) + '" height="20" fill="' + ['#F3DED2', '#E5E9D2', '#DCE9EC', '#DEDDEF'][sg.v % 4] + '" stroke="#D6C9AC"/>';
      if (x2 - x1 > 70) { s += '<text x="' + ((x1 + x2) / 2).toFixed(1) + '" y="' + (by + 14) + '" font-size="12" text-anchor="middle" fill="#16302A">' + RC_SIGNS[sg.v] + ' Rising</text>'; }
    }
    var ty = by + 36;
    for (i = 0; i <= 4; i++) { var tt = t0 + (t1 - t0) * i / 4; s += '<text x="' + Math.min(W - 40, Math.max(36, X(tt))).toFixed(1) + '" y="' + ty + '" font-size="12" text-anchor="middle" fill="#16302A">' + rcClock(tt) + '</text>'; }
    if (nEv) {
      var sy = ty + 18, cols = Math.min(res.length, 160), labels = RC.used.concat(RC.heldList);
      s += '<text x="' + pl + '" y="' + (sy - 4) + '" font-size="13" fill="#5E5747">Each event across the window (darker means a stronger contact)</text>';
      for (j = 0; j < nEv; j++) {
        var y = sy + j * rowH, isHeld = j >= RC.used.length;
        for (i = 0; i < cols; i++) {
          var a = Math.floor(i * res.length / cols), b = Math.max(a + 1, Math.floor((i + 1) * res.length / cols)), m = 0, k;
          for (k = a; k < b; k++) { if (res[k].per[j] > m) { m = res[k].per[j]; } }
          if (m <= 0.02) { continue; }
          var xa = X(res[a].c.t), xb = X(res[Math.min(res.length - 1, b)].c.t);
          s += '<rect x="' + xa.toFixed(1) + '" y="' + (y + 1) + '" width="' + Math.max(1.2, xb - xa).toFixed(1) + '" height="' + (rowH - 3) + '" fill="' + (isHeld ? '#A4552B' : '#4E3F7A') + '" opacity="' + Math.min(0.92, 0.12 + m / 2.2).toFixed(2) + '"/>';
        }
        s += '<line x1="' + pl + '" y1="' + (y + rowH - 1) + '" x2="' + (W - pr) + '" y2="' + (y + rowH - 1) + '" stroke="#EFE7D6"/>';
        s += '<text x="' + (pl + 2) + '" y="' + (y + rowH - 4) + '" font-size="11" fill="#16302A" stroke="#FBF8F1" stroke-width="3" paint-order="stroke">' + esc((isHeld ? 'Held back: ' : '') + rcEvLabel(labels[j].src)) + '</text>';
      }
    }
    var wm = rcWheelMs();
    if (wm && wm >= t0 && wm <= t1) { var wx = X(wm); s += '<line id="cds-rc-cursor" x1="' + wx.toFixed(1) + '" y1="' + (pt - 4) + '" x2="' + wx.toFixed(1) + '" y2="' + (H - 10) + '" stroke="#A4552B" stroke-width="2"/><text x="' + Math.min(W - 70, wx + 5).toFixed(1) + '" y="' + (H - 12) + '" font-size="12" fill="#A4552B">on the wheel</text>'; }
    s += '<rect id="cds-rc-hit" x="' + pl + '" y="0" width="' + (W - pl - pr) + '" height="' + H + '" fill="transparent" style="cursor:crosshair"/>';
    return s + '</svg>';
  }
  function rcHitsHTML(c, prep, labelsFrom) {
    var EN = rcEN(), o = { key: RC.key }, h = '', i;
    for (i = 0; i < prep.length; i++) {
      var r = EN.scoreEvent(RC.sNow || RC.s, c, prep[i], o, true), src = labelsFrom[i].src;
      h += '<li><b>' + esc(rcEvLabel(src)) + (src.hold ? ' (held back)' : '') + ':</b> ' + (r.hits.length ? esc(r.hits.slice(0, 3).map(function (x) { return x.t; }).join('; ')) + (r.hits.length > 3 ? ' and ' + (r.hits.length - 3) + ' more' : '') : 'no strong contact at this time') + '</li>';
    }
    return h;
  }
  function rcRenderResults() {
    var out = $('cds-rc-out'), pk = RC.peaks, best = pk[0], h = '', i, EN = rcEN();
    if (!out || !best) { return; }
    var verdict = RC.chance ? (RC.chance.verdict === 'supported' ? 'Supported: the real events point to this window far more strongly than random dates do.' : RC.chance.verdict === 'suggestive' ? 'Suggestive: the real events favor this time more than random dates, but not decisively. Treat it as a working time.' : 'No clear winner: random dates scored about as well as the real events. Use the best fit as a working time only, and add more exact dates.') : 'Add a third event (not held back) to compare the result with random dates.';
    h += '<div class="cds-rc-card"><span class="cds-rc-eye">Best fit in the window</span><div class="cds-rc-big">' + esc(rcClock(best.c.t, true)) + '</div>';
    h += '<p>' + esc(RC_SIGNS[Math.floor(best.c.asc / 30)] + ' Rising at ' + rcFmt(best.c.asc) + ' | Midheaven ' + rcFmt(best.c.mc) + ' | Moon in ' + RC_SIGNS[Math.floor(best.c.p[1] / 30)]) + '</p>';
    h += '<p class="cds-rc-verdict">' + esc(verdict) + '</p>';
    if (RC.chance) { h += '<p class="cds-small">Chance test: the events scored ' + RC.chance.real.toFixed(2) + ' against an average of ' + RC.chance.mean.toFixed(2) + ' for random dates (' + RC.chance.z.toFixed(1) + ' standard deviations).</p>'; }
    h += '<p class="cds-small">Window: ' + esc(rcClock(RC.s.start, true)) + ' to ' + esc(rcClock(RC.s.end, true)) + ', tested every ' + RC.step + ' minute' + (RC.step > 1 ? 's' : '') + '. Tap the graph to put any time on the wheel.</p>';
    h += '<div class="cds-gridwrap cds-rc-gw">' + rcGraph() + '</div></div>';
    h += '<div class="cds-rc-cands">';
    for (i = 0; i < pk.length; i++) {
      var p = pk[i];
      h += '<div class="cds-rc-card"><span class="cds-rc-eye">Candidate ' + (i + 1) + '</span><div class="cds-rc-mid">' + esc(rcClock(p.c.t)) + '</div><p class="cds-small">' + esc(RC_SIGNS[Math.floor(p.c.asc / 30)] + ' Rising ' + rcFmt(p.c.asc)) + '<br>' + esc('MC ' + rcFmt(p.c.mc)) + '<br>Fit ' + p.total.toFixed(2) + '</p>' +
        '<details class="cds-rc-why"><summary>Why this time</summary><ul class="cds-list">' + rcHitsHTML(p.c, RC.prep, RC.used) + '</ul></details>' +
        '<button type="button" class="cds-btn cds-btn-q" data-rc-try="' + p.c.t + '">Put this time on the wheel</button></div>';
    }
    h += '</div>';
    if (RC.heldList.length) {
      var scores = RC.res.map(function (r) { return r.held; }), bh = best.held, below = 0;
      for (i = 0; i < scores.length; i++) { if (scores[i] < bh) { below++; } }
      var pct = Math.round(below / scores.length * 100);
      h += '<div class="cds-rc-card"><h4>Held-back check</h4><p>The ' + RC.heldList.length + ' held-back event' + (RC.heldList.length > 1 ? 's score' : ' scores') + ' better at ' + esc(rcClock(best.c.t)) + ' than at ' + pct + '% of the other times in the window. ' + (pct >= 75 ? 'That is good independent support.' : pct >= 50 ? 'That is mild support.' : 'They do not confirm this time, so look closely at the other candidates.') + '</p></div>';
    }
    h += '<div class="cds-rc-actions"><button type="button" class="cds-btn cds-btn-q" id="cds-rc-copy">Copy the case summary</button></div>';
    out.innerHTML = h;
  }
  function rcSyncCursor() {
    if (!RC.res || !rcVisible()) { return; }
    var gw = doc.querySelector('#cds-rc-out .cds-rc-gw');
    if (gw) { gw.innerHTML = rcGraph(); }
  }
  function rcNow() {
    var box = $('cds-rc-now');
    if (!box) { return; }
    var EN = rcEN(), all = rcUsed(false).concat(rcUsed(true));
    if (!EN || !all.length || !lastModel || lastModel.sky || !lastModel.p1 || lastModel.p1.unknown) {
      box.innerHTML = '<p class="cds-small">' + (all.length ? 'Draw the chart with a birth time to see which contacts each event makes at that time.' : 'Once events are added, this shows which contacts each event makes at the birth time on the wheel. Step the time with the arrows above and watch the evidence change.') + '</p>';
      return;
    }
    var p = lastModel.p1, s = EN.setup({ centerMs: p.ms, halfMin: 0, stepMin: 2, lat: p.place.lat, lon: p.place.lon }), c = s.cands[0];
    RC.sNow = s;
    var prep = EN.prepEvents(s, all, p.ms), tot = 0, i, o = { key: RC.key };
    for (i = 0; i < prep.length; i++) { if (!all[i].src.hold) { tot += EN.scoreEvent(s, c, prep[i], o, false).score; } }
    box.innerHTML = '<p class="cds-small"><b>' + esc(rcClock(p.ms, true, p.offsetMin)) + '</b> | ' + esc(RC_SIGNS[Math.floor(c.asc / 30)] + ' Rising ' + rcFmt(c.asc) + ' | MC ' + rcFmt(c.mc)) + ' | fit ' + tot.toFixed(2) + '</p><ul class="cds-list">' + rcHitsHTML(c, prep, all) + '</ul>';
    RC.sNow = null;
  }
  function rcTry(ms) {
    var off = rcOff(ms), d = new Date(ms + off * 60000);
    $('cds-p1-date').value = ('000' + d.getUTCFullYear()).slice(-4) + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
    $('cds-p1-time').value = pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
    var u = $('cds-p1-unknown'); if (u && u.checked) { u.checked = false; $('cds-p1-time').disabled = false; }
    updateOffsetNote('p1');
    if (S.type !== 'natal' && !TYPES[S.type].noPerson) { /* keep the chosen type */ }
    var unit = $('cds-step-unit'); if (unit && stepTarget() === 'p1') { unit.value = 'min'; }
    quietDraw();
  }
  function rcGraphClick(e) {
    if (!RC.res) { return; }
    var svg = $('cds-rc-svg'); if (!svg) { return; }
    var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 820;
    var t = RC.s.start + (x - 12) / (820 - 24) * (RC.s.end - RC.s.start);
    t = Math.max(RC.s.start, Math.min(RC.s.end, t));
    t = Math.round(t / 60000) * 60000;
    rcTry(t);
  }
  function rcSummary() {
    if (!RC.res) { return ''; }
    var b = RC.peaks[0], L = [], i;
    L.push('Rectification case: ' + RC.name);
    L.push('Time on record: ' + rcClock(RC.center, true) + (lastModel && lastModel.p1 ? ', ' + lastModel.p1.place.label : ''));
    L.push('Window tested: ' + rcClock(RC.s.start, true) + ' to ' + rcClock(RC.s.end, true));
    L.push('Best fit: ' + rcClock(b.c.t, true) + ' (' + RC_SIGNS[Math.floor(b.c.asc / 30)] + ' Rising ' + rcFmt(b.c.asc) + ', MC ' + rcFmt(b.c.mc) + ')');
    if (RC.chance) { L.push('Chance test: ' + RC.chance.verdict + ' (' + RC.chance.z.toFixed(1) + ' standard deviations)'); }
    for (i = 0; i < RC.peaks.length; i++) { L.push('Candidate ' + (i + 1) + ': ' + rcClock(RC.peaks[i].c.t) + ', ' + RC_SIGNS[Math.floor(RC.peaks[i].c.asc / 30)] + ' Rising ' + rcFmt(RC.peaks[i].c.asc) + ', fit ' + RC.peaks[i].total.toFixed(2)); }
    L.push(''); L.push('Events used:');
    for (i = 0; i < RC.used.length; i++) { L.push('- ' + rcEvLabel(RC.used[i].src)); }
    if (RC.heldList.length) { L.push('Held back:'); for (i = 0; i < RC.heldList.length; i++) { L.push('- ' + rcEvLabel(RC.heldList[i].src)); } }
    L.push(''); L.push('Techniques: transits of the slow planets to the angles, solar arc directions, secondary progressed angles and Moon, primary directions (' + (RC.key === 'ptolemy' ? 'Ptolemy key' : 'Naibod key') + ') and annual profections.');
    return L.join('\n');
  }
  function rcRestore(rect) {
    RC.events = []; var i;
    if (rect && rect.events) { for (i = 0; i < rect.events.length; i++) { var e = rect.events[i]; if (e && /^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) { RC.events.push({ type: e.type || 'other', date: e.date, prec: RC_PREC[e.prec] ? e.prec : 'day', note: String(e.note || '').slice(0, 120), hold: !!e.hold }); } } }
    RC.win = rect && rect.win ? rect.win : 60; RC.key = rect && rect.key === 'ptolemy' ? 'ptolemy' : 'naibod';
    if ($('cds-rc-win')) { $('cds-rc-win').value = String(RC.win); $('cds-rc-key').value = RC.key; }
    rcRenderEvents(); rcInvalidate();
  }
  function rcClear() { RC.events = []; RC.res = null; RC.s = null; RC.prep = null; RC.hp = null; RC.peaks = null; RC.chance = null; RC.center = 0; RC.used = null; RC.heldList = null; RC.name = ''; RC.run++; RC.busy = false; }
  function rcWire() {
    var sel = $('cds-rc-type'), L = rcTypes(), i;
    if (sel && !sel.options.length) { for (i = 0; i < L.length; i++) { var o = doc.createElement('option'); o.value = L[i].id; o.textContent = L[i].n; sel.appendChild(o); } }
    on($('cds-rc-add'), 'click', rcAdd);
    on($('cds-rc-run'), 'click', rcRun);
    on($('cds-rc-win'), 'change', function () { RC.win = parseInt(this.value, 10) || 60; rcInvalidate(); });
    on($('cds-rc-key'), 'change', function () { RC.key = this.value === 'ptolemy' ? 'ptolemy' : 'naibod'; rcInvalidate(); });
    on($('cds-rc-list'), 'click', function (e) {
      var t = e.target; while (t && t !== this && !(t.getAttribute && (t.getAttribute('data-rc-del') || t.getAttribute('data-rc-hold')))) { t = t.parentNode; }
      if (!t || t === this) { return; }
      var d = t.getAttribute('data-rc-del'), hd = t.getAttribute('data-rc-hold');
      if (d) { RC.events.splice(parseInt(d, 10), 1); } else if (hd) { var ev = RC.events[parseInt(hd, 10)]; if (ev) { ev.hold = !ev.hold; } }
      rcRenderEvents(); rcInvalidate();
    });
    on($('cds-rc-out'), 'click', function (e) {
      var t = e.target;
      if (t && t.id === 'cds-rc-copy') { copyText(rcSummary(), 'Case summary copied.'); return; }
      if (t && t.id === 'cds-rc-hit') { rcGraphClick(e); return; }
      while (t && t !== this && !(t.getAttribute && t.getAttribute('data-rc-try'))) { t = t.parentNode; }
      if (t && t !== this) { rcTry(parseFloat(t.getAttribute('data-rc-try'))); }
    });
    on($('cds-tab-rect'), 'click', function () { rcNow(); rcSyncCursor(); });
    rcRenderEvents(); rcNow();
  }

  /* ---------- transit and progression timeline ---------- */
  var TL = { run: 0, busy: false, res: null };
  var TL_SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var TL_ASP = [{ a: 0, n: 'conjunct', k: 'conj' }, { a: 60, n: 'sextile', k: 'soft' }, { a: -60, n: 'sextile', k: 'soft' }, { a: 90, n: 'square', k: 'hard' }, { a: -90, n: 'square', k: 'hard' }, { a: 120, n: 'trine', k: 'soft' }, { a: -120, n: 'trine', k: 'soft' }, { a: 180, n: 'opposite', k: 'hard' }];
  var TL_COL = { conj: '#4E3F7A', hard: '#A4552B', soft: '#0E6058' };
  var DAY = 86400000;
  function tlLon(key, ms) {
    if (key === 'Chiron') { var t = E.astroTime(ms), c = E.chironLon ? E.chironLon(t) : null; return c === null ? null : E.norm(c - siderealOff(t)); }
    return lonAt(key, ms);
  }
  function tlProgMs(natal, ms) { return natal.ms + ((ms - natal.ms) / DAY / E.YEAR) * DAY; }
  function tlName(k) { return NAMES[k] || k; }
  function tlDate(ms, withYear) { var d = new Date(ms + TL.off(ms) * 60000); return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + (withYear === false ? '' : ' ' + d.getUTCFullYear()); }
  function tlMonthKey(ms) { var d = new Date(ms + TL.off(ms) * 60000); return d.getUTCFullYear() * 12 + d.getUTCMonth(); }
  function tlPos(l) { var d = E.fmtDeg(l); return d.deg + '°' + pad2(d.min) + '′ ' + d.signName; }

  /* bisection for the moment f crosses zero between a and b (f(a), f(b) of opposite sign) */
  function tlRoot(f, a, b, fa) {
    var i, m, fm;
    for (i = 0; i < 26 && b - a > 60000; i++) { m = (a + b) / 2; fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else { b = m; } }
    return (a + b) / 2;
  }
  function tlTargets(natal) {
    var out = [], L = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron', 'NNode'], i;
    for (i = 0; i < L.length; i++) { if (natal.points[L[i]]) { out.push(L[i]); } }
    if (natal.hasHouses !== false) { out.push('ASC'); out.push('MC'); }
    return out;
  }
  /* scan one mover series against the natal targets: rows of in-orb spans and exact dates */
  function tlScan(group, mover, series, times, natal, targets, orb, aspSet, exactFn, skipSelf) {
    var rows = [], ti, ai, i;
    for (ti = 0; ti < targets.length; ti++) {
      var tk = targets[ti]; if (skipSelf && tk === mover) { continue; }
      var nl = natal.points[tk].lon;
      var byName = {};
      for (ai = 0; ai < TL_ASP.length; ai++) {
        var asp = TL_ASP[ai]; if (aspSet === 'hard' && asp.k === 'soft') { continue; }
        var goal = E.norm(nl + asp.a), segs = [], ex = [], run = null, prev = null;
        for (i = 0; i < series.length; i++) {
          if (series[i] === null) { prev = null; run = null; continue; }
          var f = E.diff(series[i], goal), inn = Math.abs(f) <= orb;
          if (inn) { if (!run) { run = [times[i], times[i]]; segs.push(run); } else { run[1] = times[i]; } } else { run = null; }
          if (prev !== null && Math.abs(prev) < 15 && Math.abs(f) < 15 && ((prev < 0) !== (f < 0) || f === 0)) {
            ex.push(exactFn(goal, times[i - 1], times[i], prev));
          }
          prev = f;
        }
        if (!segs.length && !ex.length) { continue; }
        var key = asp.n, r = byName[key];
        if (!r) { r = byName[key] = { group: group, mover: mover, target: tk, asp: asp.n, kind: asp.k, segs: [], exacts: [] }; rows.push(r); }
        r.segs = r.segs.concat(segs); r.exacts = r.exacts.concat(ex);
      }
    }
    for (i = 0; i < rows.length; i++) {
      var rw = rows[i], j;
      for (j = 0; j < rw.exacts.length; j++) { var e = rw.exacts[j], hit = false, s; for (s = 0; s < rw.segs.length; s++) { if (e >= rw.segs[s][0] - DAY && e <= rw.segs[s][1] + DAY) { hit = true; } } if (!hit) { rw.segs.push([e - DAY, e + DAY]); } }
      rw.segs.sort(function (a, b) { return a[0] - b[0]; }); rw.exacts.sort(function (a, b) { return a - b; });
      rw.start = rw.segs.length ? rw.segs[0][0] : rw.exacts[0];
    }
    return rows;
  }

  function tlBuild() {
    if (TL.busy) { return; }
    var p1 = readPerson('p1', 'Birth details');
    if (p1.error) { status(p1.error, 'warn'); return; }
    var from = ($('cds-tl-from').value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!from) { status('Choose a start date for the timeline.', 'warn'); return; }
    var months = parseInt($('cds-tl-len').value, 10) || 12;
    var want = { outer: $('cds-tl-outer').checked, fast: $('cds-tl-fast').checked, prog: $('cds-tl-prog').checked, arc: $('cds-tl-arc').checked, sky: $('cds-tl-sky').checked, ecl: $('cds-tl-ecl').checked };
    var aspSet = $('cds-tl-asp').value;
    if (!want.outer && !want.fast && !want.prog && !want.arc && !want.sky && !want.ecl) { status('Tick at least one thing to include.', 'warn'); return; }
    var natal = chartOf(p1);
    var zone = p1.place.zone;
    TL.off = function (ms) { return E.zoneOffsetMin(zone, ms); };
    var t0 = E.localToUTC(+from[1], +from[2], +from[3], 0, 0, zone).ms;
    var endD = new Date(Date.UTC(+from[1], +from[2] - 1 + months, +from[3]));
    var t1 = E.localToUTC(endD.getUTCFullYear(), endD.getUTCMonth() + 1, endD.getUTCDate(), 0, 0, zone).ms;
    if (t0 < natal.ms) { status('The timeline needs to start after the birth date.', 'warn'); return; }
    var targets = tlTargets(natal), gen = ++TL.run, btn = $('cds-tl-run'), out = $('cds-tl-out');
    TL.busy = true; btn.disabled = true; btn.textContent = 'Building...';
    out.innerHTML = '<p class="cds-small" id="cds-tl-prog">Calculating...</p>';
    var rows = [], events = [], jobs = [];
    var days = [], d; for (d = t0 - DAY; d <= t1 + DAY; d += DAY) { days.push(d + 12 * 3600000); }
    var slow = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron'], fast = ['Sun', 'Mercury', 'Venus', 'Mars'];
    var movers = [];
    if (want.outer || want.sky || want.ecl) { movers = movers.concat(slow); }
    if (want.fast || want.sky) { movers = movers.concat(fast); }
    var series = {};
    function trExact(key) { return function (goal, a, b, fa) { return tlRoot(function (m) { var l = tlLon(key, m); return l === null ? 0 : E.diff(l, goal); }, a, b, fa); }; }
    /* transits, one planet per step */
    movers.forEach(function (key) {
      jobs.push(function () {
        var s = [], i; for (i = 0; i < days.length; i++) { s.push(tlLon(key, days[i])); }
        series[key] = s;
        var isFast = fast.indexOf(key) >= 0;
        if ((isFast && want.fast) || (!isFast && want.outer)) {
          var r = tlScan('tr', key, s, days, natal, targets, isFast ? 1 : (key === 'Jupiter' ? 2 : 1.5), aspSet, trExact(key), false), j;
          for (j = 0; j < r.length; j++) { rows.push(r[j]); var k; for (k = 0; k < r[j].exacts.length; k++) { if (r[j].exacts[k] >= t0 && r[j].exacts[k] <= t1) { events.push({ ms: r[j].exacts[k], cls: r[j].kind, txt: 'Transiting ' + tlName(key) + ' ' + r[j].asp + ' natal ' + tlName(r[j].target), go: 'transits' }); } } }
        }
        if (want.sky && key !== 'Sun') {
          var spd = function (m) { var a = tlLon(key, m - DAY / 2), b = tlLon(key, m + DAY / 2); return a === null || b === null ? 0 : E.diff(b, a); };
          for (i = 2; i < s.length; i++) {
            if (s[i] === null || s[i - 1] === null || s[i - 2] === null) { continue; }
            var v1 = E.diff(s[i - 1], s[i - 2]), v2 = E.diff(s[i], s[i - 1]);
            if ((v1 < 0) !== (v2 < 0)) {
              var sm = tlRoot(spd, days[i - 2], days[i], spd(days[i - 2]));
              if (sm >= t0 && sm <= t1) {
                var sl = tlLon(key, sm), near = [], q;
                for (q = 0; q < targets.length; q++) { var dd = Math.abs(E.diff(sl, natal.points[targets[q]].lon)); if (dd <= 2) { near.push(tlName(targets[q])); } }
                events.push({ ms: sm, cls: 'sky', txt: tlName(key) + ' stations ' + (v2 < 0 ? 'retrograde' : 'direct') + ' at ' + tlPos(sl) + (near.length ? ', on natal ' + near.join(' and ') : ''), go: 'transits' });
              }
            }
          }
          if (slow.indexOf(key) >= 0 || key === 'Mars') {
            for (i = 1; i < s.length; i++) {
              if (s[i] === null || s[i - 1] === null) { continue; }
              var sg0 = E.signOf(s[i - 1]), sg1 = E.signOf(s[i]);
              if (sg0 !== sg1 && days[i] >= t0 && days[i] <= t1) { events.push({ ms: days[i], cls: 'sky', txt: tlName(key) + ' enters ' + TL_SIGNS[sg1] + (E.diff(s[i], s[i - 1]) < 0 ? ' (retrograde)' : ''), go: 'transits' }); }
              if (natal.hasHouses !== false && slow.indexOf(key) >= 0) {
                var h0 = E.houseOf(s[i - 1], natal.cusps), h1 = E.houseOf(s[i], natal.cusps);
                if (h0 !== h1 && days[i] >= t0 && days[i] <= t1) { events.push({ ms: days[i], cls: 'sky', txt: tlName(key) + ' moves into the natal ' + h1 + houseSuffix(h1) + ' house' + (E.diff(s[i], s[i - 1]) < 0 ? ' (retrograde)' : ''), go: 'transits' }); }
              }
            }
          }
        }
      });
    });
    /* secondary progressions and solar arc, sampled every 4 days */
    var pt = [], x; for (x = t0 - 8 * DAY; x <= t1 + 8 * DAY; x += 4 * DAY) { pt.push(x); }
    if (want.prog) {
      ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'].forEach(function (key) {
        jobs.push(function () {
          var s = pt.map(function (m) { return lonAt(key, tlProgMs(natal, m)); });
          series['p' + key] = s;
          var r = tlScan('pr', key, s, pt, natal, targets, 1, aspSet, function (goal, a, b, fa) { return tlRoot(function (m) { return E.diff(lonAt(key, tlProgMs(natal, m)), goal); }, a, b, fa); }, false), j, k;
          for (j = 0; j < r.length; j++) { rows.push(r[j]); for (k = 0; k < r[j].exacts.length; k++) { if (r[j].exacts[k] >= t0 && r[j].exacts[k] <= t1) { events.push({ ms: r[j].exacts[k], cls: r[j].kind, txt: 'Progressed ' + tlName(key) + ' ' + r[j].asp + ' natal ' + tlName(r[j].target), go: 'progressions' }); } } }
          var i;
          for (i = 1; i < s.length; i++) {
            if (pt[i] < t0 || pt[i] > t1) { continue; }
            var g0 = E.signOf(s[i - 1]), g1 = E.signOf(s[i]);
            if (g0 !== g1) { events.push({ ms: pt[i], cls: 'sky', txt: 'Progressed ' + tlName(key) + ' enters ' + TL_SIGNS[g1], go: 'progressions' }); }
            if (key === 'Moon' && natal.hasHouses !== false) { var hh0 = E.houseOf(s[i - 1], natal.cusps), hh1 = E.houseOf(s[i], natal.cusps); if (hh0 !== hh1) { events.push({ ms: pt[i], cls: 'sky', txt: 'Progressed Moon moves into the natal ' + hh1 + houseSuffix(hh1) + ' house', go: 'progressions' }); } }
            if (key !== 'Sun' && key !== 'Moon' && i > 1) { var w1 = E.diff(s[i - 1], s[i - 2]), w2 = E.diff(s[i], s[i - 1]); if ((w1 < 0) !== (w2 < 0)) { events.push({ ms: pt[i], cls: 'sky', txt: 'Progressed ' + tlName(key) + ' stations ' + (w2 < 0 ? 'retrograde' : 'direct') + ' at ' + tlPos(s[i]) + ', a turning point that lasts years', go: 'progressions' }); } }
          }
        });
      });
      jobs.push(function () {
        var sm = series.pSun, mm = series.pMoon, i; if (!sm || !mm) { return; }
        for (i = 1; i < pt.length; i++) {
          if (pt[i] < t0 || pt[i] > t1) { continue; }
          var a0 = E.diff(mm[i - 1], sm[i - 1]), a1 = E.diff(mm[i], sm[i]);
          if (a0 < 0 && a1 >= 0 && a1 < 30) { events.push({ ms: pt[i], cls: 'conj', txt: 'Progressed New Moon at ' + tlPos(mm[i]) + ': a new roughly 30-year cycle begins', go: 'progressions' }); }
          var b0 = E.diff(mm[i - 1], E.norm(sm[i - 1] + 180)), b1 = E.diff(mm[i], E.norm(sm[i] + 180));
          if (b0 < 0 && b1 >= 0 && b1 < 30) { events.push({ ms: pt[i], cls: 'hard', txt: 'Progressed Full Moon at ' + tlPos(mm[i]) + ': the harvest point of the cycle', go: 'progressions' }); }
        }
      });
    }
    if (want.arc) {
      jobs.push(function () {
        var arcs = pt.map(function (m) { return E.diff(lonAt('Sun', tlProgMs(natal, m)), natal.points.Sun.lon); });
        var movers2 = (want.prog ? [] : ['Sun']).concat(['Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']);
        if (natal.hasHouses !== false) { movers2.push('ASC'); movers2.push('MC'); }
        movers2.forEach(function (key) {
          var s = arcs.map(function (a) { return E.norm(natal.points[key].lon + a); });
          var r = tlScan('sa', key, s, pt, natal, targets, 1, aspSet, function (goal, a, b, fa) { return tlRoot(function (m) { return E.diff(E.norm(natal.points[key].lon + E.diff(lonAt('Sun', tlProgMs(natal, m)), natal.points.Sun.lon)), goal); }, a, b, fa); }, true), j, k;
          for (j = 0; j < r.length; j++) { rows.push(r[j]); for (k = 0; k < r[j].exacts.length; k++) { if (r[j].exacts[k] >= t0 && r[j].exacts[k] <= t1) { events.push({ ms: r[j].exacts[k], cls: r[j].kind, txt: 'Solar arc ' + tlName(key) + ' ' + r[j].asp + ' natal ' + tlName(r[j].target), go: 'solararc' }); } } }
        });
      });
    }
    if (want.ecl) {
      jobs.push(function () {
        var A = root.Astronomy, list = [], e, n;
        try {
          e = A.SearchGlobalSolarEclipse(E.astroTime(t0)); n = 0;
          while (e && e.peak.date.getTime() <= t1 && n++ < 40) { list.push({ ms: e.peak.date.getTime(), solar: true, kind: e.kind }); e = A.NextGlobalSolarEclipse(e.peak); }
          e = A.SearchLunarEclipse(new Date(t0)); n = 0;
          while (e && e.peak.date.getTime() <= t1 && n++ < 40) { list.push({ ms: e.peak.date.getTime(), solar: false, kind: e.kind }); e = A.NextLunarEclipse(e.peak); }
        } catch (err) { list = []; }
        list.forEach(function (ec) {
          var l = lonAt(ec.solar ? 'Sun' : 'Moon', ec.ms), hits = [], q;
          for (q = 0; q < targets.length; q++) { var dd = E.diff(l, natal.points[targets[q]].lon); if (Math.abs(dd) <= 3) { hits.push('conjunct natal ' + tlName(targets[q])); } else if (Math.abs(Math.abs(dd) - 180) <= 3) { hits.push('opposite natal ' + tlName(targets[q])); } }
          var hs = natal.hasHouses !== false ? ', natal ' + E.houseOf(l, natal.cusps) + houseSuffix(E.houseOf(l, natal.cusps)) + ' house' : '';
          events.push({ ms: ec.ms, cls: hits.length ? 'hard' : 'sky', txt: (ec.kind ? ec.kind.charAt(0).toUpperCase() + ec.kind.slice(1) + ' ' : '') + (ec.solar ? 'solar' : 'lunar') + ' eclipse at ' + tlPos(l) + hs + (hits.length ? ', ' + hits.join(' and ') : ''), go: 'transits', ecl: true });
        });
      });
    }
    var total = jobs.length, done = 0;
    (function next() {
      if (gen !== TL.run) { return; }
      if (done < total) {
        try { jobs[done](); } catch (err) { TL.busy = false; btn.disabled = false; btn.textContent = 'Build the timeline'; status('Something went wrong while building the timeline: ' + err.message, 'warn'); return; }
        done++;
        var pg = $('cds-tl-prog'); if (pg) { pg.textContent = 'Calculating: ' + Math.round(done / total * 100) + '%'; }
        setTimeout(next, 0); return;
      }
      var order = { tr: 0, pr: 1, sa: 2 };
      rows = rows.filter(function (r) { var s; for (s = 0; s < r.segs.length; s++) { if (r.segs[s][1] >= t0 && r.segs[s][0] <= t1) { return true; } } return false; });
      rows.sort(function (a, b) { return order[a.group] - order[b.group] || a.start - b.start; });
      events.sort(function (a, b) { return a.ms - b.ms; });
      TL.res = { rows: rows, events: events, t0: t0, t1: t1, name: p1.name || 'Client', natal: natal, zone: zone, months: months };
      TL.busy = false; btn.disabled = false; btn.textContent = 'Build again';
      tlRender();
      status('Timeline ready: ' + rows.length + ' rows and ' + events.length + ' dated events.', 'ok');
    })();
  }
  function houseSuffix(n) { return n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'; }

  function tlGantt() {
    var R0 = TL.res, rows = R0.rows, W = 900, lab = 250, pr = 12, rh = 19, top = 34, i, s;
    var maxRows = 160, shown = rows.slice(0, maxRows), heads = 0, g = null;
    for (i = 0; i < shown.length; i++) { if (shown[i].group !== g) { heads++; g = shown[i].group; } }
    var H = top + (shown.length + heads) * rh + 16, t0 = R0.t0, t1 = R0.t1;
    function X(t) { return lab + (Math.max(t0, Math.min(t1, t)) - t0) / (t1 - t0) * (W - lab - pr); }
    var svg = '<svg class="cds-tl-gantt" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Timeline of transits, progressions and solar arcs">';
    svg += '<rect width="' + W + '" height="' + H + '" fill="#FBF8F1"/>';
    var mk = tlMonthKey(t0), last = tlMonthKey(t1), step = Math.max(1, Math.ceil((last - mk + 1) / 12));
    for (var m = mk; m <= last; m++) {
      var y = Math.floor(m / 12), mo = m % 12, ms = E.localToUTC(y, mo + 1, 1, 0, 0, R0.zone).ms;
      if (ms < t0 || ms > t1) { continue; }
      var xm = X(ms);
      svg += '<line x1="' + xm.toFixed(1) + '" y1="' + (top - 6) + '" x2="' + xm.toFixed(1) + '" y2="' + (H - 8) + '" stroke="#EFE7D6"/>';
      if ((m - mk) % step === 0 && xm < W - 50) { svg += '<text x="' + (xm + 3).toFixed(1) + '" y="' + (top - 12) + '" font-size="12" fill="#16302A">' + MONTHS[mo] + (mo === 0 || m === mk ? ' ' + y : '') + '</text>'; }
    }
    var now = Date.now(); if (now > t0 && now < t1) { svg += '<line x1="' + X(now).toFixed(1) + '" y1="' + (top - 6) + '" x2="' + X(now).toFixed(1) + '" y2="' + (H - 8) + '" stroke="#8C6A2B" stroke-dasharray="3 3"/><text x="' + (X(now) + 3).toFixed(1) + '" y="' + (H - 10) + '" font-size="11" fill="#8C6A2B">today</text>'; }
    var yy = top, GN = { tr: 'Transits', pr: 'Secondary progressions', sa: 'Solar arc directions' }; g = null;
    for (i = 0; i < shown.length; i++) {
      var r = shown[i];
      if (r.group !== g) { g = r.group; svg += '<text x="4" y="' + (yy + 14) + '" font-size="13" font-weight="700" fill="#A4552B">' + GN[g] + '</text><line x1="0" y1="' + (yy + rh - 1) + '" x2="' + W + '" y2="' + (yy + rh - 1) + '" stroke="#D6C9AC"/>'; yy += rh; }
      var col = TL_COL[r.kind];
      svg += '<text x="4" y="' + (yy + 13) + '" font-size="12" fill="#16302A">' + esc(tlName(r.mover) + ' ' + r.asp + ' ' + tlName(r.target)) + '</text>';
      for (s = 0; s < r.segs.length; s++) { var a = r.segs[s][0], b = r.segs[s][1]; if (b < t0 || a > t1) { continue; } svg += '<rect x="' + X(a).toFixed(1) + '" y="' + (yy + 5) + '" width="' + Math.max(3, X(b) - X(a)).toFixed(1) + '" height="9" rx="4" fill="' + col + '" opacity=".35"/>'; }
      for (s = 0; s < r.exacts.length; s++) { var e = r.exacts[s]; if (e < t0 || e > t1) { continue; } svg += '<circle cx="' + X(e).toFixed(1) + '" cy="' + (yy + 9.5) + '" r="5.5" fill="' + col + '" stroke="#fff" stroke-width="1.5" data-tl-go="' + Math.round(e) + '" data-tl-type="' + ({ tr: 'transits', pr: 'progressions', sa: 'solararc' })[r.group] + '" style="cursor:pointer"><title>' + esc(tlDate(e)) + '</title></circle>'; }
      yy += rh;
    }
    svg += '</svg>';
    return { svg: svg, more: rows.length - shown.length };
  }
  function tlRender() {
    var out = $('cds-tl-out'), R0 = TL.res, h = '';
    if (!out || !R0) { return; }
    var gt = tlGantt();
    h += '<p class="cds-small">' + esc(R0.name) + ' | ' + esc(tlDate(R0.t0)) + ' to ' + esc(tlDate(R0.t1)) + '. Bars show when each contact is within orb; dots are the exact dates. Tap a dot or a date to see that chart on the wheel.</p>';
    h += '<p class="cds-tl-key"><span style="background:' + TL_COL.conj + '"></span>Conjunction <span style="background:' + TL_COL.hard + '"></span>Square or opposition <span style="background:' + TL_COL.soft + '"></span>Trine or sextile</p>';
    h += R0.rows.length ? '<div class="cds-gridwrap cds-tl-gw">' + gt.svg + '</div>' + (gt.more > 0 ? '<p class="cds-small">' + gt.more + ' more rows are in the list below. Choose "Conjunctions, squares and oppositions" or a shorter range for a smaller chart.</p>' : '') : '<p class="cds-small">No aspects within orb in this range.</p>';
    h += '<h4>Month by month</h4>';
    if (!R0.events.length) { h += '<p class="cds-small">No exact dates in this range.</p>'; }
    var cur = null, i;
    for (i = 0; i < R0.events.length; i++) {
      var ev = R0.events[i], k = tlMonthKey(ev.ms);
      if (k !== cur) { if (cur !== null) { h += '</ul>'; } cur = k; h += '<h5 class="cds-tl-month">' + MONTHS[k % 12] + ' ' + Math.floor(k / 12) + '</h5><ul class="cds-tl-list">'; }
      h += '<li class="cds-tl-' + ev.cls + '"><button type="button" class="cds-tl-date" data-tl-go="' + Math.round(ev.ms) + '" data-tl-type="' + ev.go + '">' + esc(tlDate(ev.ms, false)) + '</button><span>' + esc(ev.txt) + '</span></li>';
    }
    if (cur !== null) { h += '</ul>'; }
    h += '<div class="cds-rc-actions"><button type="button" class="cds-btn cds-btn-q" id="cds-tl-copy">Copy the timeline</button></div>';
    out.innerHTML = h;
  }
  function tlText() {
    var R0 = TL.res; if (!R0) { return ''; }
    var L = ['Timeline for ' + R0.name + ': ' + tlDate(R0.t0) + ' to ' + tlDate(R0.t1), ''], i, cur = null;
    for (i = 0; i < R0.events.length; i++) { var k = tlMonthKey(R0.events[i].ms); if (k !== cur) { cur = k; L.push(''); L.push(MONTHS[k % 12] + ' ' + Math.floor(k / 12)); } L.push(tlDate(R0.events[i].ms, false) + ': ' + R0.events[i].txt); }
    return L.join('\n').replace(/\n\n\n/g, '\n\n');
  }
  function tlGo(ms, type) {
    if (!TL.res) { return; }
    var off = TL.off(ms), d = new Date(ms + off * 60000);
    S.type = TYPES[type] ? type : 'transits';
    $('cds-ev-date').value = ('000' + d.getUTCFullYear()).slice(-4) + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
    $('cds-ev-time').value = pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
    $('cds-ev-same').checked = true;
    syncTypeUI(); calculate();
  }
  function tlClear() { TL.run++; TL.busy = false; TL.res = null; var o = $('cds-tl-out'); if (o) { o.innerHTML = ''; } var b = $('cds-tl-run'); if (b) { b.disabled = false; b.textContent = 'Build the timeline'; } }
  function tlWire() {
    var f = $('cds-tl-from'); if (f && !f.value) { var n = new Date(); f.value = n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-01'; }
    on($('cds-tl-run'), 'click', tlBuild);
    on($('cds-tl-out'), 'click', function (e) {
      var t = e.target;
      if (t && t.id === 'cds-tl-copy') { copyText(tlText(), 'Timeline copied.'); return; }
      while (t && t !== this && !(t.getAttribute && t.getAttribute('data-tl-go'))) { t = t.parentNode; }
      if (t && t !== this) { tlGo(parseFloat(t.getAttribute('data-tl-go')), t.getAttribute('data-tl-type')); }
    });
  }

  /* ---------- essential dignities (traditional, Egyptian terms, Chaldean faces, Dorothean triplicities) ---------- */
  var DG_SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  var DG_TRAD = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
  var DG_DOM = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  var DG_MODERN = { 7: 'Pluto', 10: 'Uranus', 11: 'Neptune' };
  var DG_EXALT = { Sun: [0, 19], Moon: [1, 3], Mercury: [5, 15], Venus: [11, 27], Mars: [9, 28], Jupiter: [3, 15], Saturn: [6, 21] };
  var DG_EXSIGN = (function () { var o = {}, k; for (k in DG_EXALT) { if (DG_EXALT.hasOwnProperty(k)) { o[DG_EXALT[k][0]] = k; } } return o; })();
  /* Dorothean triplicity rulers: [day, night, participating] by element (fire, earth, air, water) */
  var DG_TRIP = [['Sun', 'Jupiter', 'Saturn'], ['Venus', 'Moon', 'Mars'], ['Saturn', 'Mercury', 'Jupiter'], ['Venus', 'Mars', 'Moon']];
  var DG_TERMS = [
    [['Jupiter', 6], ['Venus', 12], ['Mercury', 20], ['Mars', 25], ['Saturn', 30]],
    [['Venus', 8], ['Mercury', 14], ['Jupiter', 22], ['Saturn', 27], ['Mars', 30]],
    [['Mercury', 6], ['Jupiter', 12], ['Venus', 17], ['Mars', 24], ['Saturn', 30]],
    [['Mars', 7], ['Venus', 13], ['Mercury', 19], ['Jupiter', 26], ['Saturn', 30]],
    [['Jupiter', 6], ['Venus', 11], ['Saturn', 18], ['Mercury', 24], ['Mars', 30]],
    [['Mercury', 7], ['Venus', 17], ['Jupiter', 21], ['Mars', 28], ['Saturn', 30]],
    [['Saturn', 6], ['Mercury', 14], ['Jupiter', 21], ['Venus', 28], ['Mars', 30]],
    [['Mars', 7], ['Venus', 11], ['Mercury', 19], ['Jupiter', 24], ['Saturn', 30]],
    [['Jupiter', 12], ['Venus', 17], ['Mercury', 21], ['Saturn', 26], ['Mars', 30]],
    [['Mercury', 7], ['Jupiter', 14], ['Venus', 22], ['Saturn', 26], ['Mars', 30]],
    [['Mercury', 7], ['Venus', 13], ['Jupiter', 20], ['Mars', 25], ['Saturn', 30]],
    [['Venus', 12], ['Jupiter', 16], ['Mercury', 19], ['Mars', 28], ['Saturn', 30]]
  ];
  var DG_CHALDEAN = ['Mars', 'Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter'];
  function dgRulers(lon, day) {
    var s = Math.floor(E.norm(lon) / 30), d = E.norm(lon) - s * 30, el = s % 4, i, term = null;
    for (i = 0; i < 5; i++) { if (d < DG_TERMS[s][i][1]) { term = DG_TERMS[s][i][0]; break; } }
    var trip = DG_TRIP[el];
    return { sign: s, deg: d, dom: DG_DOM[s], exalt: DG_EXSIGN[s] || null, trip: day ? trip[0] : trip[1], tripOther: day ? trip[1] : trip[0], tripPart: trip[2], term: term, face: DG_CHALDEAN[(s * 3 + Math.floor(d / 10)) % 7], detr: DG_DOM[(s + 6) % 12], fall: DG_EXSIGN[(s + 6) % 12] || null };
  }
  /* Lilly's points for planet p at position lon */
  function dgScore(p, lon, day) {
    var r = dgRulers(lon, day), sc = 0, has = [];
    if (r.dom === p) { sc += 5; has.push('Rulership'); }
    if (r.exalt === p) { sc += 4; has.push('Exaltation'); }
    if (r.trip === p) { sc += 3; has.push('Triplicity'); }
    if (r.term === p) { sc += 2; has.push('Term'); }
    if (r.face === p) { sc += 1; has.push('Face'); }
    var debil = [];
    if (r.detr === p) { sc -= 5; debil.push('Detriment'); }
    if (r.fall === p) { sc -= 4; debil.push('Fall'); }
    var pereg = !has.length;
    if (pereg) { sc -= 5; }
    return { score: sc, has: has, debil: debil, peregrine: pereg, r: r };
  }
  /* almuten of a degree: the planet with the most points there (rulership 5, exaltation 4, triplicity 3, term 2, face 1) */
  function dgAlmuten(lon, day) {
    var r = dgRulers(lon, day), pts = {}, i, best = null, ties = [];
    function add(p, n) { if (p) { pts[p] = (pts[p] || 0) + n; } }
    add(r.dom, 5); add(r.exalt, 4); add(r.trip, 3); add(r.term, 2); add(r.face, 1);
    for (i = 0; i < DG_TRAD.length; i++) { var p = DG_TRAD[i]; if (pts[p] && (best === null || pts[p] > pts[best])) { best = p; } }
    for (i = 0; i < DG_TRAD.length; i++) { if (pts[DG_TRAD[i]] === pts[best]) { ties.push(DG_TRAD[i]); } }
    return { planet: best, points: pts[best], ties: ties, all: pts };
  }
  function dgSignOf(c, p) { return Math.floor(E.norm(c.points[p].lon) / 30); }
  function dgHTML(c, hasH, model) {
    if (!c || !c.points || !c.points.Sun) { return '<p class="cds-small">Draw a chart to see its dignities.</p>'; }
    var day = !!c.dayChart, h = '', i, j, rows = '';
    var title = model && model.outer ? 'Inner wheel' : (model && model.sky ? 'The sky right now' : 'This chart');
    h += '<p class="cds-small">' + esc(title) + ' | ' + (day ? 'Day chart' : 'Night chart') + ' | ' + (c.zodiac === 'sidereal' ? 'Sidereal zodiac' : 'Tropical zodiac') + '. Traditional rulers, Dorothean triplicities by sect, Egyptian terms and Chaldean faces, scored with William Lilly\'s points.</p>';
    var info = {};
    for (i = 0; i < DG_TRAD.length; i++) {
      var p = DG_TRAD[i], pt = c.points[p]; if (!pt) { continue; }
      var s = dgScore(p, pt.lon, day); info[p] = s;
      var st = s.has.concat(s.debil); if (s.peregrine) { st.push('Peregrine'); }
      rows += '<tr><td><b>' + esc(NAMES[p] || p) + '</b></td><td class="cds-num">' + esc(E.fmtDeg(pt.lon).text) + '</td><td>' + esc(s.r.dom) + '</td><td>' + esc(s.r.exalt || '') + '</td><td>' + esc(s.r.trip) + '</td><td>' + esc(s.r.term) + '</td><td>' + esc(s.r.face) + '</td><td>' + esc(st.join(', ')) + '</td><td class="cds-num"><b>' + (s.score > 0 ? '+' : '') + s.score + '</b></td></tr>';
    }
    h += '<h4>Essential dignity table</h4><div class="cds-scroll"><table class="cds-table cds-dg-table"><thead><tr><th>Planet</th><th>Position</th><th>Ruler</th><th>Exalted</th><th>Triplicity</th><th>Term</th><th>Face</th><th>Its own condition</th><th>Score</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    h += '<p class="cds-small">The Ruler to Face columns name the planets that hold dignity where each planet sits. Points: rulership +5, exaltation +4, triplicity +3, term +2, face +1, detriment minus 5, fall minus 4, peregrine (no essential dignity at all) minus 5.</p>';
    /* strongest and weakest */
    var ranked = DG_TRAD.filter(function (p) { return info[p]; }).sort(function (a, b) { return info[b].score - info[a].score; });
    if (ranked.length) {
      var top = ranked[0], low = ranked[ranked.length - 1];
      h += '<div class="cds-dg-cards"><div class="cds-rc-card"><span class="cds-rc-eye">Most dignified</span><div class="cds-rc-mid">' + esc(NAMES[top] || top) + '</div><p class="cds-small">' + esc((info[top].score > 0 ? '+' : '') + info[top].score + ' | ' + (info[top].has.join(', ') || 'no dignity')) + '</p></div>' +
        '<div class="cds-rc-card"><span class="cds-rc-eye">Most debilitated</span><div class="cds-rc-mid">' + esc(NAMES[low] || low) + '</div><p class="cds-small">' + esc((info[low].score > 0 ? '+' : '') + info[low].score + ' | ' + (info[low].debil.concat(info[low].peregrine ? ['Peregrine'] : []).join(', ') || 'no debility')) + '</p></div></div>';
    }
    /* receptions */
    var rec = [];
    for (i = 0; i < DG_TRAD.length; i++) {
      for (j = i + 1; j < DG_TRAD.length; j++) {
        var a = DG_TRAD[i], b = DG_TRAD[j]; if (!info[a] || !info[b]) { continue; }
        var ra = info[a].r, rb = info[b].r, kinds = [];
        if (ra.dom === b && rb.dom === a) { kinds.push('by rulership'); }
        if (ra.exalt === b && rb.exalt === a) { kinds.push('by exaltation'); }
        if ((ra.dom === b && rb.exalt === a) || (ra.exalt === b && rb.dom === a)) { kinds.push('mixed (rulership and exaltation)'); }
        if (!kinds.length && ra.trip === b && rb.trip === a) { kinds.push('by triplicity'); }
        if (!kinds.length && ra.term === b && rb.term === a) { kinds.push('by term'); }
        if (kinds.length) { rec.push((NAMES[a] || a) + ' and ' + (NAMES[b] || b) + ': ' + kinds.join('; ')); }
      }
    }
    h += '<h4>Mutual receptions</h4>' + (rec.length ? '<ul class="cds-list">' + rec.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="cds-small">None among the seven traditional planets.</p>');
    /* almutens */
    var keys = [['Sun', 'Sun'], ['Moon', 'Moon']];
    if (hasH && c.points.ASC) { keys.push(['ASC', 'Ascendant']); keys.push(['MC', 'Midheaven']); }
    if (hasH && c.points.Fortune) { keys.push(['Fortune', 'Part of Fortune']); }
    var tot = {}, al = '';
    for (i = 0; i < keys.length; i++) {
      var am = dgAlmuten(c.points[keys[i][0]].lon, day), k2;
      for (k2 in am.all) { if (am.all.hasOwnProperty(k2) && DG_TRAD.indexOf(k2) >= 0) { tot[k2] = (tot[k2] || 0) + am.all[k2]; } }
      al += '<tr><td>' + esc(keys[i][1]) + '</td><td class="cds-num">' + esc(E.fmtDeg(c.points[keys[i][0]].lon).text) + '</td><td><b>' + esc(am.ties.map(function (x) { return NAMES[x] || x; }).join(' and ')) + '</b>' + (am.ties.length > 1 ? ' (tied)' : '') + '</td><td class="cds-num">' + am.points + '</td></tr>';
    }
    var tb = null, k3; for (k3 in tot) { if (tot.hasOwnProperty(k3) && (tb === null || tot[k3] > tot[tb])) { tb = k3; } }
    h += '<h4>Almutens</h4><div class="cds-scroll"><table class="cds-table"><thead><tr><th>Point</th><th>Position</th><th>Almuten</th><th>Points</th></tr></thead><tbody>' + al + '</tbody></table></div>';
    if (tb) { h += '<p class="cds-small">Summed over these ' + keys.length + ' points, <b>' + esc(NAMES[tb] || tb) + '</b> holds the most dignity (' + tot[tb] + ' points), a simple almuten of the chart. Full almuten figuris methods also count the prenatal lunation and the planetary day and hour.</p>'; }
    /* dispositorship */
    var chain = '', fin = [];
    for (i = 0; i < DG_TRAD.length; i++) { var q = DG_TRAD[i]; if (info[q] && info[q].r.dom === q) { fin.push(q); } }
    var all = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var disp = all.filter(function (p) { return c.points[p]; }).map(function (p) { var sg = dgSignOf(c, p), m = DG_MODERN[sg]; return (NAMES[p] || p) + ' in ' + DG_SIGNS[sg] + ' is ruled by ' + DG_DOM[sg] + (m ? ' (modern ' + m + ')' : ''); });
    var finalTxt;
    if (fin.length === 1) {
      var reach = true; for (i = 0; i < DG_TRAD.length; i++) { var cur = DG_TRAD[i], n = 0; while (info[cur] && info[cur].r.dom !== cur && n < 8) { cur = info[cur].r.dom; n++; } if (cur !== fin[0]) { reach = false; } }
      finalTxt = reach ? 'Final dispositor: <b>' + esc(NAMES[fin[0]] || fin[0]) + '</b>, in its own sign; every traditional planet traces back to it.' : esc(NAMES[fin[0]] || fin[0]) + ' is in its own sign, but not every planet traces back to it, so there is no single final dispositor.';
    } else if (fin.length > 1) { finalTxt = 'More than one planet is in its own sign (' + esc(fin.map(function (x) { return NAMES[x] || x; }).join(', ')) + '), so there is no single final dispositor.'; }
    else { finalTxt = 'No traditional planet is in its own sign, so the rulership chain ends in a loop rather than a single final dispositor.'; }
    h += '<h4>Dispositors</h4><p>' + finalTxt + '</p><details class="cds-more"><summary>Who rules each planet</summary><ul class="cds-list">' + disp.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>';
    return h;
  }

  /* ---------- asteroids: tables load on first use ---------- */
  var AST_KEYS = ['Ceres', 'Pallas', 'Juno', 'Vesta', 'Eris'], astLoading = false;
  function astWanted() { var i; for (i = 0; i < AST_KEYS.length; i++) { if (S.points[AST_KEYS[i]]) { return true; } } return false; }
  function astSrc() {
    var ss = doc.getElementsByTagName('script'), i;
    for (i = 0; i < ss.length; i++) { var u = ss[i].src || ''; if (/\/cds\.js(\?.*)?$/.test(u)) { return u.replace(/cds\.js(\?.*)?$/, 'cds-ast.js'); } }
    return 'https://cdn.jsdelivr.net/gh/adventuresastrology-svg/aia-site-assets@main/practitioner-center/cds-ast.js';
  }
  function astEnsure() {
    if (root.CDS_AST || astLoading || !astWanted()) { return; }
    astLoading = true;
    status('Loading the asteroid tables...', 'ok');
    root.CDS_AST_READY = function () { astLoading = false; redraw(); status('Asteroids ready.', 'ok'); };
    var s = doc.createElement('script'); s.src = astSrc(); s.async = true;
    s.onerror = function () { astLoading = false; status('The asteroid tables could not load. Check the connection and tick the box again.', 'warn'); };
    doc.head.appendChild(s);
  }

  /* ---------- declinations, parallels, antiscia ---------- */
  var DC_PLAN = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
  var DC_ECL = ['NNode', 'SNode', 'Fortune', 'Vertex', 'ASC', 'MC'];
  var DC_REAL = { natal: 1, transits: 1, progressions: 1, solararc: 1, solarreturn: 1, lunarreturn: 1, planetreturn: 1, relocated: 1, synastry: 1, davison: 1, moment: 1 };
  function dcFmt(d) { var a = Math.abs(d), g = Math.floor(a), m = Math.round((a - g) * 60); if (m === 60) { g++; m = 0; } return g + '°' + pad2(m) + '′ ' + (d >= 0 ? 'N' : 'S'); }
  function dcValues(c) {
    var Ast = root.Astronomy, t = E.astroTime(c.ms), out = {}, i, k, eps = c.eps;
    var rot = Ast.Rotation_EQJ_EQD(t);
    for (i = 0; i < DC_PLAN.length; i++) {
      k = DC_PLAN[i]; if (!c.points[k]) { continue; }
      var v = Ast.RotateVector(rot, Ast.GeoVector(Ast.Body[k], t, true));
      out[k] = Math.atan2(v.z, Math.sqrt(v.x * v.x + v.y * v.y)) * 180 / Math.PI;
    }
    for (i = 0; i < DC_ECL.length; i++) {
      k = DC_ECL[i]; if (!c.points[k]) { continue; }
      if ((k === 'Fortune' || k === 'Vertex' || k === 'ASC' || k === 'MC') && c.hasHouses === false) { continue; }
      var lt = E.norm(c.points[k].lon + (c.ayanamsa || 0));
      out[k] = Math.asin(Math.sin(eps * Math.PI / 180) * Math.sin(lt * Math.PI / 180)) * 180 / Math.PI;
    }
    return out;
  }
  function dcHTML(c, model) {
    if (!c || !c.points || !c.points.Sun || !c.ms) { return '<p class="cds-small">Draw a chart to see its declinations.</p>'; }
    var type = model && model.sky ? 'moment' : (model ? model.type : S.type);
    if (model && model.realInner !== undefined ? !model.realInner : !DC_REAL[type]) { return '<p class="cds-small">Declinations need a chart drawn from a real moment in the sky. ' + esc(TYPES[type] ? TYPES[type].label : 'This chart') + ' is a calculated chart, so switch to the birth chart to see them.</p>'; }
    var dv = dcValues(c), eps = c.eps, keys = [], i, j, k, h = '';
    var want = keysFor(c, true);
    for (i = 0; i < want.length; i++) { if (dv.hasOwnProperty(want[i])) { keys.push(want[i]); } }
    if (want.indexOf('SNode') < 0) { keys = keys.filter(function (x) { return x !== 'SNode'; }); }
    h += '<p class="cds-small">' + esc(model && model.outer ? 'Inner wheel' : (model && model.sky ? 'The sky right now' : 'This chart')) + '. Declination is distance north or south of the celestial equator. A planet beyond the Sun\'s greatest declination (' + dcFmt(eps).replace(' N', '') + ' this year) is out of bounds: it works outside the usual rules and tends to show up in extreme or unusual ways.</p>';
    var rows = '', oob = [];
    for (i = 0; i < keys.length; i++) {
      k = keys[i]; var d = dv[k], isOob = DC_PLAN.indexOf(k) >= 0 && Math.abs(d) > eps;
      if (isOob) { oob.push(NAMES[k] || k); }
      rows += '<tr><td><b>' + esc(NAMES[k] || k) + '</b></td><td class="cds-num">' + esc(E.fmtDeg(c.points[k].lon).text) + '</td><td class="cds-num">' + dcFmt(d) + '</td><td>' + (isOob ? '<b>Out of bounds</b> by ' + dcFmt(Math.abs(d) - eps).replace(/ [NS]$/, '') : '') + '</td></tr>';
    }
    h += '<div class="cds-scroll"><table class="cds-table"><thead><tr><th>Point</th><th>Longitude</th><th>Declination</th><th>Bounds</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    h += '<p>' + (oob.length ? '<b>Out of bounds:</b> ' + esc(oob.join(', ')) + '.' : 'No planets are out of bounds.') + '</p>';
    /* parallels */
    var par = [], orb = 1;
    for (i = 0; i < keys.length; i++) {
      for (j = i + 1; j < keys.length; j++) {
        var a = keys[i], b = keys[j];
        if ((a === 'NNode' && b === 'SNode') || (a === 'ASC' && b === 'MC')) { continue; }
        var da = dv[a], db = dv[b];
        if ((da >= 0) === (db >= 0) && Math.abs(da - db) <= orb) { par.push({ t: (NAMES[a] || a) + ' parallel ' + (NAMES[b] || b), o: Math.abs(da - db) }); }
        else if ((da >= 0) !== (db >= 0) && Math.abs(da + db) <= orb) { par.push({ t: (NAMES[a] || a) + ' contraparallel ' + (NAMES[b] || b), o: Math.abs(da + db) }); }
      }
    }
    par.sort(function (x, y) { return x.o - y.o; });
    h += '<h4>Parallels and contraparallels</h4><p class="cds-small">Within 1°. A parallel works like a conjunction; a contraparallel works like an opposition.</p>';
    h += par.length ? '<ul class="cds-list">' + par.map(function (x) { return '<li>' + esc(x.t) + ' <span class="cds-small">(' + dcFmt(x.o).replace(/ [NS]$/, '') + ')</span></li>'; }).join('') + '</ul>' : '<p class="cds-small">None within 1°.</p>';
    /* antiscia */
    var trop = {}, ak = want.filter(function (x) { return c.points[x] && x !== 'SNode' && x !== 'DSC' && x !== 'IC' && !((x === 'Fortune' || x === 'Vertex') && c.hasHouses === false); });
    for (i = 0; i < ak.length; i++) { trop[ak[i]] = E.norm(c.points[ak[i]].lon + (c.ayanamsa || 0)); }
    var ant = [];
    for (i = 0; i < ak.length; i++) {
      for (j = 0; j < ak.length; j++) {
        if (i === j) { continue; }
        var A1 = ak[i], B1 = ak[j], an = E.norm(180 - trop[A1]);
        var o1 = Math.abs(E.diff(an, trop[B1])), o2 = Math.abs(E.diff(E.norm(an + 180), trop[B1]));
        if (i < j && o1 <= orb) { ant.push({ t: (NAMES[A1] || A1) + ' antiscion conjunct ' + (NAMES[B1] || B1), o: o1 }); }
        if (i < j && o2 <= orb) { ant.push({ t: (NAMES[A1] || A1) + ' contra-antiscion conjunct ' + (NAMES[B1] || B1), o: o2 }); }
      }
    }
    ant.sort(function (x, y) { return x.o - y.o; });
    h += '<h4>Antiscia</h4><p class="cds-small">Within 1°. An antiscion is a point\'s mirror image across the Cancer and Capricorn axis (equal day length); a contra-antiscion mirrors it across Aries and Libra. A planet on another\'s antiscion acts like a hidden conjunction.</p>';
    h += ant.length ? '<ul class="cds-list">' + ant.map(function (x) { return '<li>' + esc(x.t) + ' <span class="cds-small">(' + dcFmt(x.o).replace(/ [NS]$/, '') + ')</span></li>'; }).join('') + '</ul>' : '<p class="cds-small">None within 1°.</p>';
    var mir = ak.filter(function (x) { return DC_PLAN.indexOf(x) >= 0; }).map(function (x) { var l = E.norm(180 - trop[x] - (c.ayanamsa || 0)); return (NAMES[x] || x) + ' mirrors to ' + E.fmtDeg(l).text; });
    h += '<details class="cds-more"><summary>Antiscia positions</summary><ul class="cds-list">' + mir.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>';
    if (c.points.Chiron || root.CDS_AST) { h += '<p class="cds-small">Chiron and the asteroids are left out here: their tables hold longitude only, so their declinations would not be exact.</p>'; }
    return h;
  }

  /* ---------- controls ---------- */
  function syncTypeUI() {
    var t = TYPES[S.type];
    $('cds-p2-box').hidden = !t.two;
    $('cds-p1-box').hidden = !!t.noPerson;
    var evb = $('cds-ev-box');
    evb.hidden = !t.ev;
    if (t.ev) {
      var ek = t.ev;
      $('cds-ev-datewrap').hidden = ek === 'year' || ek === 'place' || ek === 'harmonic' || ek === 'persona' || ek === 'where';
      $('cds-ev-yearwrap').hidden = ek !== 'year';
      $('cds-ev-timewrap').hidden = ek !== 'datetime';
      $('cds-ev-planetwrap').hidden = ek !== 'planet';
      $('cds-ev-harmwrap').hidden = ek !== 'harmonic';
      $('cds-ev-personawrap').hidden = ek !== 'persona'; $('cds-ev-modwrap').hidden = ek !== 'ephem';
      $('cds-ev-namewrap').hidden = !t.noPerson;
      $('cds-ev-placewrap').hidden = !(ek === 'datetime' || ek === 'year' || ek === 'after' || ek === 'planet' || ek === 'place' || ek === 'where');
      var noSame = ek === 'place' || !!t.noPerson;
      $('cds-ev-samewrap').hidden = noSame;
      if (noSame) { $('cds-ev-same').checked = false; } else if (!places.ev) { $('cds-ev-same').checked = true; }
      var lab = t.noPerson ? 'Date, time and place of this moment' : { datetime: 'Transits for this date and time', date: 'Progress the chart to this date', persona: 'Choose the planet', where: 'Where to read the directions from', ephem: 'Start the year on this date', year: 'Solar return for this year', after: S.type === 'lunaropp' ? 'First lunar opposition after this date' : 'First lunar return after this date', planet: 'Find the return closest before this date', place: 'Relocate the birth chart', harmonic: 'Choose the harmonic' }[ek];
      $('cds-ev-legend').textContent = lab;
      $('cds-ev-placelegend').textContent = S.type === 'transits' || S.type === 'triwheel' ? 'Location for the transit chart' : ek === 'where' ? 'City the client is living in, moving to or visiting' : S.type === 'relocated' ? 'City to relocate to' : t.noPerson ? 'Where it happens' : 'Location for the return chart (where the client will be)';
      if (!$('cds-ev-date').value) { var n = new Date(); $('cds-ev-date').value = n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate()); }
      if (!$('cds-ev-time').value) { var n2 = new Date(); $('cds-ev-time').value = pad2(n2.getHours()) + ':' + pad2(n2.getMinutes()); }
      if (!$('cds-ev-year').value) { $('cds-ev-year').value = new Date().getFullYear(); }
    }
    $('cds-ev-placefields').hidden = $('cds-ev-same').checked;
    var chips = doc.querySelectorAll('#cds-types [data-type]'), i;
    for (i = 0; i < chips.length; i++) { chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-type') === S.type ? 'true' : 'false'); }
    $('cds-type-note').textContent = t.d || '';
    $('cds-alt-wrap').hidden = !(t.solo || t.around); $('cds-alt').checked = !!S.alt; $('cds-alt-text').textContent = t.solo ? 'Show it on its own, without the birth chart' : S.type === 'progcomposite' ? 'Place it around the composite chart' : 'Place it around the birth chart';
    $('cds-p1-legend').textContent = t.two ? 'First person' : 'Birth details';
    stopPlay(); syncStepUI();
  }
  function syncDesignUI() {
    var th = doc.querySelectorAll('[data-theme-pick]'), i;
    for (i = 0; i < th.length; i++) { th[i].setAttribute('aria-pressed', th[i].getAttribute('data-theme-pick') === S.theme ? 'true' : 'false'); }
    var map = { 'cds-opt-aspects': 'showAspects', 'cds-opt-degrees': 'showDegrees', 'cds-opt-housenums': 'showHouseNums', 'cds-opt-details': 'showDetails', 'cds-opt-tint': 'elementTint', 'cds-opt-minor': 'minor' }, k;
    for (k in map) { if (map.hasOwnProperty(k) && $(k)) { $(k).checked = !!S[map[k]]; } }
    for (i = 0; i < EXTRA.length; i++) { if ($('cds-pt-' + EXTRA[i])) { $('cds-pt-' + EXTRA[i]).checked = !!S.points[EXTRA[i]]; } }
    $('cds-houses').value = S.houseSystem; $('cds-zodiac').value = S.zodiac; $('cds-ayan').value = S.ayanamsa; $('cds-node').value = S.nodeType;
    $('cds-orb').value = String(S.orb); $('cds-brand').value = S.brand; $('cds-size').value = String(S.exportSize);
    $('cds-brandtag').value = S.brandTag || ''; $('cds-brandcolor').value = /^#[0-9a-fA-F]{6}$/.test(S.brandColor || '') ? S.brandColor : '#0E6058';
    $('cds-opt-brand').checked = !!S.showBrand; syncLogoUI();
    $('cds-ayan-wrap').hidden = S.zodiac !== 'sidereal';
    syncExtUI();
  }

  function fillSelects() {
    var hs = $('cds-houses'), ay = $('cds-ayan'), i, o;
    for (i = 0; i < E.HOUSE_SYSTEMS.length; i++) { o = doc.createElement('option'); o.value = E.HOUSE_SYSTEMS[i].key; o.textContent = E.HOUSE_SYSTEMS[i].name; hs.appendChild(o); }
    for (i = 0; i < E.AYANAMSAS.length; i++) { o = doc.createElement('option'); o.value = E.AYANAMSAS[i].key; o.textContent = E.AYANAMSAS[i].name; ay.appendChild(o); }
    var dl = $('cds-zones');
    try { if (dl && Intl.supportedValuesOf) { var zs = Intl.supportedValuesOf('timeZone'); for (i = 0; i < zs.length; i++) { o = doc.createElement('option'); o.value = zs[i]; dl.appendChild(o); } } } catch (e) { }
    var tc = $('cds-types'), k, b;
    var gl = '', gb = null;
    for (k in TYPES) { if (TYPES.hasOwnProperty(k)) { if (TYPES[k].g !== gl) { gl = TYPES[k].g; b = doc.createElement('p'); b.className = 'cds-tg'; b.textContent = gl; tc.appendChild(b); gb = doc.createElement('div'); gb.className = 'cds-chips'; gb.setAttribute('role', 'group'); gb.setAttribute('aria-label', gl); tc.appendChild(gb); } b = doc.createElement('button'); b.type = 'button'; b.className = 'cds-chip'; b.setAttribute('data-type', k); b.title = TYPES[k].d; b.textContent = TYPES[k].label; gb.appendChild(b); } }
    var themes = doc.querySelectorAll('.cds-themes'), j;
    for (j = 0; j < themes.length; j++) {
      for (k in R.THEMES) { if (R.THEMES.hasOwnProperty(k)) { b = doc.createElement('button'); b.type = 'button'; b.className = 'cds-theme'; b.setAttribute('data-theme-pick', k); b.innerHTML = '<span class="cds-sw cds-sw-' + k + '"></span>' + esc(R.THEMES[k].name); themes[j].appendChild(b); } }
    }
  }

  function wire() {
    on($('cds-types'), 'click', function (e) { var t = e.target; while (t && t !== this && !t.getAttribute('data-type')) { t = t.parentNode; } if (t && t.getAttribute && t.getAttribute('data-type')) { var nt = t.getAttribute('data-type'); if (nt !== S.type) { S.alt = false; } S.type = nt; syncTypeUI(); } });
    var thc = doc.querySelectorAll('.cds-themes'), i;
    for (i = 0; i < thc.length; i++) {
      on(thc[i], 'click', function (e) { var t = e.target; while (t && t !== this && !t.getAttribute('data-theme-pick')) { t = t.parentNode; } if (t && t.getAttribute && t.getAttribute('data-theme-pick')) { pickTheme(t.getAttribute('data-theme-pick')); syncDesignUI(); saveSettings(); redraw(); } });
    }
    var toggles = { 'cds-opt-aspects': 'showAspects', 'cds-opt-degrees': 'showDegrees', 'cds-opt-housenums': 'showHouseNums', 'cds-opt-details': 'showDetails', 'cds-opt-tint': 'elementTint', 'cds-opt-minor': 'minor' }, k;
    for (k in toggles) { if (toggles.hasOwnProperty(k)) { (function (id, key) { on($(id), 'change', function () { S[key] = this.checked; saveSettings(); redraw(); }); })(k, toggles[k]); } }
    for (i = 0; i < EXTRA.length; i++) { (function (key) { on($('cds-pt-' + key), 'change', function () { S.points[key] = this.checked; saveSettings(); redraw(); astEnsure(); }); })(EXTRA[i]); }
    astEnsure();
    on($('cds-houses'), 'change', function () { S.houseSystem = this.value; saveSettings(); redraw(); });
    on($('cds-zodiac'), 'change', function () { S.zodiac = this.value; syncDesignUI(); saveSettings(); redraw(); });
    on($('cds-ayan'), 'change', function () { S.ayanamsa = this.value; saveSettings(); redraw(); });
    on($('cds-node'), 'change', function () { S.nodeType = this.value; saveSettings(); redraw(); });
    on($('cds-orb'), 'change', function () { S.orb = parseFloat(this.value) || 1; saveSettings(); redraw(); });
    on($('cds-brand'), 'input', function () { S.brand = this.value.slice(0, 60); saveSettings(); redraw(); });
    on($('cds-size'), 'change', function () { S.exportSize = parseInt(this.value, 10) || 2400; saveSettings(); });
    on($('cds-brandtag'), 'input', function () { S.brandTag = this.value.slice(0, 80); saveSettings(); redraw(); });
    on($('cds-brandcolor'), 'input', function () { S.brandColor = this.value; saveSettings(); redraw(); });
    on($('cds-opt-brand'), 'change', function () { S.showBrand = this.checked; saveSettings(); redraw(); });
    on($('cds-logo'), 'change', function () { if (this.files && this.files[0]) { readLogo(this.files[0]); } this.value = ''; });
    on($('cds-logo-clear'), 'click', function () { logoData = ''; try { root.localStorage.removeItem(LOGO_KEY); } catch (e) { } syncLogoUI(); redraw(); status('Logo removed.', 'ok'); });
    on($('cds-file-save'), 'click', saveToFile);
    on($('cds-file-list'), 'click', function (e) {
      var t = e.target; while (t && t !== this && !(t.getAttribute && (t.getAttribute('data-open') || t.getAttribute('data-del')))) { t = t.parentNode; }
      if (!t || t === this) { return; }
      if (t.getAttribute('data-open')) { openSaved(t.getAttribute('data-open')); } else { deleteSaved(t.getAttribute('data-del')); }
    });
    on($('cds-step-back'), 'click', function () { stopPlay(); stepBy(-1); });
    on($('cds-step-fwd'), 'click', function () { stopPlay(); stepBy(1); });
    on($('cds-play'), 'click', function () { if (playTimer) { stopPlay(); } else { startPlay(); } });
    on($('cds-ev-same'), 'change', syncTypeUI);
    on($('cds-draw'), 'click', function () { stopPlay(); calculate(); });
    on($('cds-form'), 'submit', function (e) { e.preventDefault(); calculate(); });
    wireExt(); rcWire(); tlWire();
    on($('cds-x-png'), 'click', exportPNG);
    on($('cds-x-svg'), 'click', exportSVG);
    on($('cds-x-print'), 'click', printSheet);
    on($('cds-x-copy'), 'click', function () { copyText(positionsText(), 'Positions and aspects copied.'); });
    on($('cds-modal-close'), 'click', closeModal);
    on($('cds-modal'), 'click', function (e) { if (e.target === this) { closeModal(); } });
    on(doc, 'keydown', function (e) { if (e.keyCode === 27 && !$('cds-modal').hidden) { closeModal(); } });
    var slots = ['p1', 'p2'], s;
    for (s = 0; s < slots.length; s++) {
      (function (sl) {
        on($('cds-' + sl + '-date'), 'change', function () { updateOffsetNote(sl); });
        on($('cds-' + sl + '-time'), 'change', function () { updateOffsetNote(sl); });
        on($('cds-' + sl + '-unknown'), 'change', function () { $('cds-' + sl + '-time').disabled = this.checked; updateOffsetNote(sl); });
      })(slots[s]);
    }
    wirePlace('p1'); wirePlace('p2'); wirePlace('ev');
    var ps = ['p1', 'p2'], pj;
    for (pj = 0; pj < ps.length; pj++) {
      (function (sl) { on($('cds-' + sl + '-client'), 'change', function () { if (this.value !== '') { loadClient(sl, HOST.clients[parseInt(this.value, 10)]); if (sl === 'p1') { tlClear(); } if (sl === 'p1' && RC.events.length) { rcRestore(null); status('New client loaded, so the rectification events were cleared.', 'ok'); } renderFileBox(); } }); })(ps[pj]);
    }
    /* output tabs */
    var tabs = doc.querySelectorAll('#cds-outtabs [role=tab]');
    for (i = 0; i < tabs.length; i++) {
      on(tabs[i], 'click', function () {
        var j;
        for (j = 0; j < tabs.length; j++) { var sel = tabs[j] === this; tabs[j].setAttribute('aria-selected', sel ? 'true' : 'false'); tabs[j].tabIndex = sel ? 0 : -1; $(tabs[j].getAttribute('aria-controls')).hidden = !sel; }
      });
      on(tabs[i], 'keydown', function (e) {
        var list = Array.prototype.slice.call(tabs), idx = list.indexOf(this);
        if (e.keyCode === 39 || e.keyCode === 37) { e.preventDefault(); var nx = list[(idx + (e.keyCode === 39 ? 1 : list.length - 1)) % list.length]; nx.focus(); nx.click(); }
      });
    }
  }

  function start() {
    if (!$('cds-root') || $('cds-root').getAttribute('data-ready')) { return; }
    E = root.CDS_ENGINE; R = root.CDS_RENDER;
    if (!E || !R || !root.Astronomy) { return false; }
    $('cds-root').setAttribute('data-ready', '1');
    loadSettings();
    if (HOST.hosted) { S.brand = (HOST.brand || '').slice(0, 60); S.brandTag = (HOST.brandTag || '').slice(0, 80); S.brandColor = HOST.brandColor || ''; }
    else {
      if (!S.brand && HOST.brand) { S.brand = HOST.brand.slice(0, 60); }
      if (!S.brandTag && HOST.brandTag) { S.brandTag = HOST.brandTag.slice(0, 80); }
      if (!S.brandColor && HOST.brandColor) { S.brandColor = HOST.brandColor; }
    }
    fillSelects(); wire(); syncTypeUI(); syncDesignUI(); fillClientPickers();
    setPlace('p1', null); setPlace('p2', null); setPlace('ev', null);
    if (HOST.current) { loadClient('p1', HOST.current); var m = buildModel(); draw(m.error ? skyNowModel() : m); }
    else { draw(skyNowModel()); }
    status('', '');
    return true;
  }

  root.CDS_STUDIO = { start: start, configure: configure, clear: clearAll, loadClient: loadClient, state: S, places: places, setPlace: setPlace, calculate: calculate, positionsText: positionsText };
})(window);


(function (root) {
  'use strict';
  var MARKUP = "<div class=\"cds-wrap\" id=\"cds-root\">\n  <header class=\"cds-head\"><div>\n    <h2 class=\"cds-title\">Chart Design Station</h2>\n    <p class=\"cds-lede\">Thirty chart types and twelve house systems, tropical or sidereal. Choose a design, set the colors and export it at print quality for readings, reports and slides.</p>\n  </div></header>\n  <div class=\"cds-grid\">\n    <section class=\"cds-stage\" id=\"cds-stage\" aria-label=\"Chart\">\n      <div class=\"cds-stagebar\"><div class=\"cds-themes\" role=\"group\" aria-label=\"Chart design\"></div></div>\n      <div class=\"cds-fig\" id=\"cds-figure\"></div>\n      <p class=\"cds-cap\" id=\"cds-caption\"></p>\n      <div class=\"cds-export\">\n        <button type=\"button\" class=\"cds-btn\" id=\"cds-x-png\">Save image</button>\n        <button type=\"button\" class=\"cds-btn\" id=\"cds-x-svg\">SVG for print</button>\n        <button type=\"button\" class=\"cds-btn\" id=\"cds-x-print\">Print or PDF</button>\n        <button type=\"button\" class=\"cds-btn\" id=\"cds-x-copy\">Copy positions</button>\n      </div>\n      <div class=\"cds-stepper\" role=\"group\" aria-labelledby=\"cds-step-label\">\n        <span class=\"cds-step-l\" id=\"cds-step-label\">Step the birth time</span>\n        <div class=\"cds-step-row\">\n          <button type=\"button\" class=\"cds-btn\" id=\"cds-step-back\">Back</button>\n          <select id=\"cds-step-unit\" aria-label=\"Step size\"><option value=\"min\">10 minutes</option><option value=\"hour\">1 hour</option><option value=\"day\">1 day</option><option value=\"week\">1 week</option><option value=\"month\">1 month</option><option value=\"year\">1 year</option></select>\n          <button type=\"button\" class=\"cds-btn\" id=\"cds-step-fwd\">Forward</button>\n          <button type=\"button\" class=\"cds-btn\" id=\"cds-play\" aria-pressed=\"false\">Play</button>\n        </div>\n      </div>\n      <p class=\"cds-status\" id=\"cds-status\" role=\"status\" aria-live=\"polite\"></p>\n      <section class=\"cds-filebox\" id=\"cds-filebox\" hidden aria-labelledby=\"cds-file-head\">\n        <h4 id=\"cds-file-head\">Client file</h4>\n        <div id=\"cds-file-form\" hidden>\n          <div class=\"cds-row\">\n            <label class=\"cds-field\"><span>Chart title</span><input type=\"text\" id=\"cds-file-title\" maxlength=\"80\" autocomplete=\"off\"></label>\n            <label class=\"cds-field\"><span>Private note (optional)</span><input type=\"text\" id=\"cds-file-note\" maxlength=\"300\" autocomplete=\"off\"></label>\n          </div>\n          <button type=\"button\" class=\"cds-btn cds-btn-save\" id=\"cds-file-save\">Save this chart to the client file</button>\n        </div>\n        <div id=\"cds-file-list\"></div>\n      </section>\n      <div class=\"cds-tabs\" id=\"cds-outtabs\" role=\"tablist\" aria-label=\"Chart details\">\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"true\" aria-controls=\"cds-out-positions\" id=\"cds-tab-positions\">Positions</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-aspects\" id=\"cds-tab-aspects\">Aspects</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-houses\" id=\"cds-tab-houses\">Houses</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-balance\" id=\"cds-tab-balance\">Balance and patterns</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-dignity\" id=\"cds-tab-dignity\">Dignities</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-decl\" id=\"cds-tab-decl\">Declinations</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-rect\" id=\"cds-tab-rect\">Rectification</button>\n        <button type=\"button\" class=\"cds-tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" aria-controls=\"cds-out-timeline\" id=\"cds-tab-timeline\">Timeline</button>\n      </div>\n      <div class=\"cds-out\" id=\"cds-out-positions\" role=\"tabpanel\" aria-labelledby=\"cds-tab-positions\"></div>\n      <div class=\"cds-out\" id=\"cds-out-aspects\" role=\"tabpanel\" aria-labelledby=\"cds-tab-aspects\" hidden></div>\n      <div class=\"cds-out\" id=\"cds-out-houses\" role=\"tabpanel\" aria-labelledby=\"cds-tab-houses\" hidden></div>\n      <div class=\"cds-out\" id=\"cds-out-balance\" role=\"tabpanel\" aria-labelledby=\"cds-tab-balance\" hidden></div>\n      <div class=\"cds-out\" id=\"cds-out-dignity\" role=\"tabpanel\" aria-labelledby=\"cds-tab-dignity\" hidden></div>\n      <div class=\"cds-out\" id=\"cds-out-decl\" role=\"tabpanel\" aria-labelledby=\"cds-tab-decl\" hidden></div>\n      <div class=\"cds-out cds-tl\" id=\"cds-out-timeline\" role=\"tabpanel\" aria-labelledby=\"cds-tab-timeline\" hidden>\n        <p class=\"cds-small\">See what is coming for the client on the wheel: when each transit, progression and solar arc comes into orb, when it is exact, and the stations, sign changes and eclipses along the way. Good for session planning and yearly forecasts.</p>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Start date</span><input type=\"date\" id=\"cds-tl-from\" min=\"1800-01-01\" max=\"2399-12-31\"></label>\n          <label class=\"cds-field\"><span>Length</span><select id=\"cds-tl-len\"><option value=\"3\">3 months</option><option value=\"6\">6 months</option><option value=\"12\" selected>1 year</option><option value=\"24\">2 years</option><option value=\"60\">5 years</option></select></label>\n        </div>\n        <label class=\"cds-field\"><span>Aspects</span><select id=\"cds-tl-asp\"><option value=\"all\">All major aspects</option><option value=\"hard\">Conjunctions, squares and oppositions</option></select></label>\n        <p class=\"cds-small\">Include</p>\n        <div class=\"cds-row\">\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-outer\" checked> Transits of Jupiter to Pluto and Chiron</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-prog\" checked> Secondary progressions</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-arc\" checked> Solar arc directions</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-sky\" checked> Stations and sign and house changes</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-ecl\" checked> Eclipses</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-tl-fast\"> Transits of the Sun, Mercury, Venus and Mars (best for 3 to 6 months)</label>\n        </div>\n        <button type=\"button\" class=\"cds-btn cds-btn-main\" id=\"cds-tl-run\">Build the timeline</button>\n        <div id=\"cds-tl-out\" aria-live=\"polite\"></div>\n      </div>\n      <div class=\"cds-out cds-rc\" id=\"cds-out-rect\" role=\"tabpanel\" aria-labelledby=\"cds-tab-rect\" hidden>\n        <p class=\"cds-small\">Rectification works backward from the client's life to the birth time that fits it best. Add dated life events, choose how far the recorded time could be off, and the lab tests every minute in that window with transits to the angles, solar arc directions, progressed angles and Moon, primary directions and annual profections. If the birth time is unknown, the whole day is tested.</p>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>How far off could the recorded time be?</span><select id=\"cds-rc-win\"><option value=\"10\">Plus or minus 10 minutes</option><option value=\"20\">Plus or minus 20 minutes</option><option value=\"30\">Plus or minus 30 minutes</option><option value=\"60\" selected>Plus or minus 1 hour</option><option value=\"120\">Plus or minus 2 hours</option><option value=\"240\">Plus or minus 4 hours</option><option value=\"720\">The whole day</option></select></label>\n          <label class=\"cds-field\"><span>Primary direction key</span><select id=\"cds-rc-key\"><option value=\"naibod\">Naibod</option><option value=\"ptolemy\">Ptolemy (1 degree a year)</option></select></label>\n        </div>\n        <details class=\"cds-more\" open><summary>Life events<span id=\"cds-rc-count\"></span></summary>\n          <div class=\"cds-row\">\n            <label class=\"cds-field\"><span>What happened</span><select id=\"cds-rc-type\"></select></label>\n            <label class=\"cds-field\"><span>Date</span><input type=\"date\" id=\"cds-rc-date\" min=\"1800-01-01\" max=\"2399-12-31\"></label>\n          </div>\n          <div class=\"cds-row\">\n            <label class=\"cds-field\"><span>How sure is the date?</span><select id=\"cds-rc-prec\"><option value=\"day\">Exact day</option><option value=\"month\">Month and year</option><option value=\"year\">Year only</option></select></label>\n            <label class=\"cds-field\"><span>Short label (optional)</span><input type=\"text\" id=\"cds-rc-note\" maxlength=\"120\" autocomplete=\"off\" placeholder=\"First marriage\"></label>\n          </div>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-rc-hold\"> Hold this event back to check the result afterward</label>\n          <button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-rc-add\">Add event</button>\n          <div id=\"cds-rc-list\"></div>\n        </details>\n        <button type=\"button\" class=\"cds-btn cds-btn-main\" id=\"cds-rc-run\">Test every time in the window</button>\n        <div id=\"cds-rc-out\" aria-live=\"polite\"></div>\n        <h4>Evidence at the time on the wheel</h4>\n        <div id=\"cds-rc-now\"></div>\n        <p class=\"cds-small\">Events stay with this session until you save the chart to the client file, which keeps the case for next time.</p>\n      </div>\n    </section>\n    <form id=\"cds-form\" novalidate aria-label=\"Chart details\">\n      <fieldset><legend>Chart type</legend><div id=\"cds-types\"></div>\n        <p class=\"cds-small\" id=\"cds-type-note\" aria-live=\"polite\" style=\"margin-top:12px !important\"></p>\n        <label class=\"cds-check\" id=\"cds-alt-wrap\" hidden><input type=\"checkbox\" id=\"cds-alt\"> <span id=\"cds-alt-text\">Place it around the birth chart</span></label>\n        <div class=\"cds-row\" style=\"margin-top:12px\">\n          <label class=\"cds-field\"><span>House system</span><select id=\"cds-houses\"></select></label>\n          <label class=\"cds-field\"><span>Zodiac</span><select id=\"cds-zodiac\"><option value=\"tropical\">Tropical</option><option value=\"sidereal\">Sidereal</option></select></label>\n        </div>\n        <label class=\"cds-field\" id=\"cds-ayan-wrap\" hidden><span>Ayanamsa</span><select id=\"cds-ayan\"></select></label>\n      </fieldset>\n      \n    <fieldset id=\"cds-p1-box\"><legend id=\"cds-p1-legend\">Birth details</legend>\n      <label class=\"cds-field\" id=\"cds-p1-pickwrap\" hidden><span>Saved client</span><select id=\"cds-p1-client\"><option value=\"\">Choose a saved client</option></select></label>\n      <label class=\"cds-field\"><span>Name</span><input type=\"text\" id=\"cds-p1-name\" autocomplete=\"off\" maxlength=\"60\"></label>\n      <div class=\"cds-row\">\n        <label class=\"cds-field\"><span>Birth date</span><input type=\"date\" id=\"cds-p1-date\" min=\"1800-01-01\" max=\"2399-12-31\"></label>\n        <label class=\"cds-field\"><span>Birth time (local clock)</span><input type=\"time\" id=\"cds-p1-time\"></label>\n      </div>\n      <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-p1-unknown\"> Time unknown</label>\n      \n      <label class=\"cds-field\"><span>Birth place</span>\n        <div class=\"cds-search\"><input type=\"text\" id=\"cds-p1-place\" autocomplete=\"off\" placeholder=\"Start typing a city\" aria-describedby=\"cds-p1-chosen\"><button type=\"button\" class=\"cds-btn\" id=\"cds-p1-find\">Search</button></div>\n      </label>\n      <ul class=\"cds-results\" id=\"cds-p1-results\" aria-live=\"polite\"></ul>\n      <div class=\"cds-chosen\" id=\"cds-p1-chosen\"><span>No place chosen yet</span></div>\n      <details class=\"cds-manual\"><summary>Enter coordinates by hand</summary>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Latitude</span><input type=\"text\" id=\"cds-p1-lat\" inputmode=\"text\" placeholder=\"38.58 or 38N35\"></label>\n          <label class=\"cds-field\"><span>Longitude</span><input type=\"text\" id=\"cds-p1-lon\" inputmode=\"text\" placeholder=\"-121.49 or 121W29\"></label>\n        </div>\n        <label class=\"cds-field\"><span>Time zone</span><input type=\"text\" id=\"cds-p1-zone\" list=\"cds-zones\" placeholder=\"America/Los_Angeles\" autocomplete=\"off\"></label>\n        <button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-p1-apply\">Use these coordinates</button>\n      </details>\n      <div class=\"cds-tz\" id=\"cds-p1-tznote\" aria-live=\"polite\"></div>\n      <details class=\"cds-manual\"><summary>Override the UTC offset</summary>\n        <label class=\"cds-field\"><span>UTC offset at birth, if the record says otherwise</span><input type=\"text\" id=\"cds-p1-offset\" placeholder=\"-7, +5:30 or UTC-8\" autocomplete=\"off\"></label>\n      </details>\n    </fieldset>\n      \n    <fieldset id=\"cds-p2-box\" hidden><legend id=\"cds-p2-legend\">Second person</legend>\n      <label class=\"cds-field\" id=\"cds-p2-pickwrap\" hidden><span>Saved client</span><select id=\"cds-p2-client\"><option value=\"\">Choose a saved client</option></select></label>\n      <label class=\"cds-field\"><span>Name</span><input type=\"text\" id=\"cds-p2-name\" autocomplete=\"off\" maxlength=\"60\"></label>\n      <div class=\"cds-row\">\n        <label class=\"cds-field\"><span>Birth date</span><input type=\"date\" id=\"cds-p2-date\" min=\"1800-01-01\" max=\"2399-12-31\"></label>\n        <label class=\"cds-field\"><span>Birth time (local clock)</span><input type=\"time\" id=\"cds-p2-time\"></label>\n      </div>\n      <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-p2-unknown\"> Time unknown</label>\n      \n      <label class=\"cds-field\"><span>Birth place</span>\n        <div class=\"cds-search\"><input type=\"text\" id=\"cds-p2-place\" autocomplete=\"off\" placeholder=\"Start typing a city\" aria-describedby=\"cds-p2-chosen\"><button type=\"button\" class=\"cds-btn\" id=\"cds-p2-find\">Search</button></div>\n      </label>\n      <ul class=\"cds-results\" id=\"cds-p2-results\" aria-live=\"polite\"></ul>\n      <div class=\"cds-chosen\" id=\"cds-p2-chosen\"><span>No place chosen yet</span></div>\n      <details class=\"cds-manual\"><summary>Enter coordinates by hand</summary>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Latitude</span><input type=\"text\" id=\"cds-p2-lat\" inputmode=\"text\" placeholder=\"38.58 or 38N35\"></label>\n          <label class=\"cds-field\"><span>Longitude</span><input type=\"text\" id=\"cds-p2-lon\" inputmode=\"text\" placeholder=\"-121.49 or 121W29\"></label>\n        </div>\n        <label class=\"cds-field\"><span>Time zone</span><input type=\"text\" id=\"cds-p2-zone\" list=\"cds-zones\" placeholder=\"America/Los_Angeles\" autocomplete=\"off\"></label>\n        <button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-p2-apply\">Use these coordinates</button>\n      </details>\n      <div class=\"cds-tz\" id=\"cds-p2-tznote\" aria-live=\"polite\"></div>\n      <details class=\"cds-manual\"><summary>Override the UTC offset</summary>\n        <label class=\"cds-field\"><span>UTC offset at birth, if the record says otherwise</span><input type=\"text\" id=\"cds-p2-offset\" placeholder=\"-7, +5:30 or UTC-8\" autocomplete=\"off\"></label>\n      </details>\n    </fieldset>\n      \n    <fieldset id=\"cds-ev-box\" hidden><legend id=\"cds-ev-legend\">Date</legend>\n      <div class=\"cds-row\">\n        <label class=\"cds-field\" id=\"cds-ev-datewrap\"><span>Date</span><input type=\"date\" id=\"cds-ev-date\" min=\"1800-01-01\" max=\"2399-12-31\"></label>\n        <label class=\"cds-field\" id=\"cds-ev-timewrap\"><span>Time (local clock)</span><input type=\"time\" id=\"cds-ev-time\"></label>\n        <label class=\"cds-field\" id=\"cds-ev-yearwrap\" hidden><span>Year</span><input type=\"number\" id=\"cds-ev-year\" min=\"1800\" max=\"2399\" inputmode=\"numeric\"></label>\n        <label class=\"cds-field\" id=\"cds-ev-planetwrap\" hidden><span>Planet</span><select id=\"cds-ev-planet\"><option>Saturn</option><option>Jupiter</option><option>Mars</option><option>Venus</option><option>Mercury</option></select></label>\n        <label class=\"cds-field\" id=\"cds-ev-harmwrap\" hidden><span>Harmonic number (2 to 360)</span><input type=\"number\" id=\"cds-ev-harm\" min=\"2\" max=\"360\" value=\"5\" inputmode=\"numeric\" list=\"cds-harmlist\"></label><datalist id=\"cds-harmlist\"><option value=\"4\">Effort and challenge</option><option value=\"5\">Creativity and style</option><option value=\"7\">Inspiration and calling</option><option value=\"8\">Drive and achievement</option><option value=\"9\">Joy and fulfillment</option><option value=\"12\">Service and devotion</option></datalist>\n        <label class=\"cds-field\" id=\"cds-ev-personawrap\" hidden><span>Planet</span><select id=\"cds-ev-persona\"><option>Moon</option><option>Mercury</option><option>Venus</option><option>Mars</option><option>Jupiter</option><option>Saturn</option><option>Uranus</option><option>Neptune</option><option>Pluto</option></select></label>\n        <label class=\"cds-field\" id=\"cds-ev-modwrap\" hidden><span>Scale</span><select id=\"cds-ev-mod\"><option value=\"90\">90 degrees: conjunctions, squares, oppositions</option><option value=\"45\">45 degrees: every hard aspect</option><option value=\"30\">30 degrees: every 30 degree aspect</option><option value=\"360\">Full zodiac: conjunctions</option></select></label>\n        <label class=\"cds-field\" id=\"cds-ev-namewrap\" hidden><span>Name this chart (optional)</span><input type=\"text\" id=\"cds-ev-name\" placeholder=\"A launch, a wedding, a question\" autocomplete=\"off\"></label>\n      </div>\n      <div id=\"cds-ev-placewrap\">\n        <p class=\"cds-small\" id=\"cds-ev-placelegend\">Location</p>\n        <label class=\"cds-check\" id=\"cds-ev-samewrap\"><input type=\"checkbox\" id=\"cds-ev-same\" checked> Same as birth place</label>\n        <div id=\"cds-ev-placefields\" hidden>\n      <label class=\"cds-field\"><span>Location</span>\n        <div class=\"cds-search\"><input type=\"text\" id=\"cds-ev-place\" autocomplete=\"off\" placeholder=\"Start typing a city\" aria-describedby=\"cds-ev-chosen\"><button type=\"button\" class=\"cds-btn\" id=\"cds-ev-find\">Search</button></div>\n      </label>\n      <ul class=\"cds-results\" id=\"cds-ev-results\" aria-live=\"polite\"></ul>\n      <div class=\"cds-chosen\" id=\"cds-ev-chosen\"><span>No place chosen yet</span></div>\n      <details class=\"cds-manual\"><summary>Enter coordinates by hand</summary>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Latitude</span><input type=\"text\" id=\"cds-ev-lat\" inputmode=\"text\" placeholder=\"38.58 or 38N35\"></label>\n          <label class=\"cds-field\"><span>Longitude</span><input type=\"text\" id=\"cds-ev-lon\" inputmode=\"text\" placeholder=\"-121.49 or 121W29\"></label>\n        </div>\n        <label class=\"cds-field\"><span>Time zone</span><input type=\"text\" id=\"cds-ev-zone\" list=\"cds-zones\" placeholder=\"America/Los_Angeles\" autocomplete=\"off\"></label>\n        <button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-ev-apply\">Use these coordinates</button>\n      </details></div>\n      </div>\n    </fieldset>\n      <button type=\"submit\" class=\"cds-btn cds-btn-main\" id=\"cds-draw\">Draw chart</button>\n      <details class=\"cds-more\"><summary>More calculation settings</summary>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Lunar nodes</span><select id=\"cds-node\"><option value=\"true\">True node</option><option value=\"mean\">Mean node</option></select></label>\n          <label class=\"cds-field\"><span>Planets</span><select id=\"cds-pset\"><option value=\"ten\">Sun to Pluto</option><option value=\"seven\">Traditional seven, Sun to Saturn</option></select></label>\n        </div>\n        <p class=\"cds-small\">Extra points</p>\n        <div class=\"cds-row\"><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Chiron\"> Chiron</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-NNode\"> North Node</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-SNode\"> South Node</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Lilith\"> Lilith (mean Black Moon)</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Fortune\"> Part of Fortune</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Spirit\"> Part of Spirit</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Vertex\"> Vertex</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Ceres\"> Ceres</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Pallas\"> Pallas</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Juno\"> Juno</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Vesta\"> Vesta</label><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-pt-Eris\"> Eris</label></div>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Orbs</span><select id=\"cds-orb\"><option value=\"0.7\">Tight</option><option value=\"1\">Standard</option><option value=\"1.25\">Wide</option></select></label>\n          <div><p class=\"cds-small\">Aspects</p><label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-minor\"> Include minor aspects</label></div>\n        </div>\n      </details>\n      <details class=\"cds-more\" open><summary>Design options</summary>\n        <p class=\"cds-small\">Ready-made looks</p>\n        <div class=\"cds-chips\" id=\"cds-looks\" role=\"group\" aria-label=\"Ready-made looks\" style=\"margin-bottom:12px\"></div>\n        <p class=\"cds-small\">Chart design</p>\n        <div class=\"cds-themes\" role=\"group\" aria-label=\"Chart design\" style=\"margin:4px 0 10px\"></div>\n        <div class=\"cds-row\">\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-aspects\"> Aspect lines</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-degrees\"> Degrees on the wheel</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-housenums\"> House numbers</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-tint\"> Color the zodiac ring</label>\n          <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-details\"> Chart details in the corners</label>\n        </div>\n        <p class=\"cds-small\" style=\"margin-top:12px !important\">Zodiac colors</p>\n        <div class=\"cds-themes\" id=\"cds-pals\" role=\"group\" aria-label=\"Zodiac colors\"></div>\n        <div class=\"cds-row\" id=\"cds-owncolors\" hidden style=\"margin-top:8px\">\n          <label class=\"cds-field\"><span>Fire</span><input type=\"color\" id=\"cds-own-fire\"></label><label class=\"cds-field\"><span>Earth</span><input type=\"color\" id=\"cds-own-earth\"></label>\n          <label class=\"cds-field\"><span>Air</span><input type=\"color\" id=\"cds-own-air\"></label><label class=\"cds-field\"><span>Water</span><input type=\"color\" id=\"cds-own-water\"></label>\n        </div>\n        <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-deep\"> Deep colors</label>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Wheel layout</span><select id=\"cds-layout\"><option value=\"zodiac\">Zodiac wheel: equal signs</option><option value=\"houses\">House wheel: equal houses</option></select></label>\n          <label class=\"cds-field\"><span>Turn the wheel</span><select id=\"cds-orient\"><option value=\"asc\">Ascendant on the left</option><option value=\"mc\">Midheaven at the top</option><option value=\"aries\">Aries on the left</option></select></label>\n          <label class=\"cds-field\"><span>House colors</span><select id=\"cds-housetint\"><option value=\"none\">None</option><option value=\"house\">A color for each house</option><option value=\"angular\">Angular, succedent, cadent</option></select></label>\n          <label class=\"cds-field\"><span>Planet colors</span><select id=\"cds-pcolor\"><option value=\"theme\">From the design</option><option value=\"own\">A color for each planet</option><option value=\"sign\">Color of the sign</option><option value=\"single\">One ink</option></select></label>\n          <label class=\"cds-field\"><span>Aspect colors</span><select id=\"cds-acolor\"><option value=\"theme\">Hard, soft and minor</option><option value=\"each\">A color for each aspect</option><option value=\"single\">One ink</option></select></label>\n          <label class=\"cds-field\"><span>Aspect lines</span><select id=\"cds-aweight\"><option value=\"0.7\">Fine</option><option value=\"1\">Standard</option><option value=\"1.5\">Bold</option><option value=\"2.1\">Extra bold</option></select></label>\n        </div>\n        <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-aglyph\"> Aspect symbols on the lines</label>\n        <p class=\"cds-small\" style=\"margin-top:12px !important\">Your branding</p>\n        <label class=\"cds-check\"><input type=\"checkbox\" id=\"cds-opt-brand\"> Show my branding on charts and prints</label>\n        <label class=\"cds-field\"><span>Prepared by (your name or practice)</span><input type=\"text\" id=\"cds-brand\" maxlength=\"60\" autocomplete=\"off\"></label>\n        <label class=\"cds-field\"><span>Website or tagline</span><input type=\"text\" id=\"cds-brandtag\" maxlength=\"80\" autocomplete=\"off\" placeholder=\"yourwebsite.com\"></label>\n        <div class=\"cds-row\">\n          <label class=\"cds-field\"><span>Brand color</span><input type=\"color\" id=\"cds-brandcolor\" value=\"#0E6058\"></label>\n          <div class=\"cds-field\"><span>Logo (kept in this browser)</span><div class=\"cds-logo-box\"><div class=\"cds-logo-prev\" id=\"cds-logo-preview\"></div><label class=\"cds-btn cds-btn-q cds-file\">Choose logo<input type=\"file\" id=\"cds-logo\" accept=\"image/*\"></label><button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-logo-clear\" hidden>Remove</button></div></div>\n        </div>\n        <label class=\"cds-field\"><span>Image size</span><select id=\"cds-size\"><option value=\"1600\">1600 px, for screens</option><option value=\"2400\">2400 px, for reports</option><option value=\"3600\">3600 px, for large prints</option></select></label>\n      </details>\n    </form>\n  </div>\n  <div class=\"cds-modal\" id=\"cds-modal\" hidden aria-hidden=\"true\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cds-modal-title\">\n    <div class=\"cds-modal-card\"><div class=\"cds-modal-head\"><h3 id=\"cds-modal-title\">Export</h3><button type=\"button\" class=\"cds-btn cds-btn-q\" id=\"cds-modal-close\">Close</button></div><div id=\"cds-modal-body\"></div></div>\n  </div>\n  <div class=\"cds-print\" id=\"cds-print\"></div>\n  <datalist id=\"cds-zones\"></datalist>\n</div>", CSS = "/*\nVOICE: a calm scholar's drafting table for working practitioners\nIDEA: the astrolabe maker's bench, one instrument large, tools laid beside it\nPICTURE: the live chart wheel, drawn at full size\nCOLOUR and TYPE: AIA parchment, forest ink, turquoise and amethyst | Cinzel titles, EB Garamond text\nLAYOUT: wheel left and tools right on wide screens; title, wheel, tools stacked on narrow ones\n*/\n/* Squarespace Fluid Engine: let this block span the full section width and grow with its content */\n.fe-block:has(#cds-root):not(:has(#pc-root)){grid-column:2 / -2 !important;height:auto !important}\n.fe-block:has(#cds-root):not(:has(#pc-root)) .sqs-block,.fe-block:has(#cds-root):not(:has(#pc-root)) .sqs-block-content{height:auto !important}\n.cds-wrap{--cds-bg:#F4EFE4;--cds-card:#FBF8F1;--cds-ink:#16302A;--cds-soft:#5E5747;--cds-rule:#D6C9AC;--cds-brass:#8C6A2B;--cds-tq:#0E6058;--cds-am:#4E3F7A;--cds-cu:#A4552B;--cds-mist:#C9E1DD;\n  background:var(--cds-bg) !important;color:var(--cds-ink) !important;font-family:'EB Garamond',Garamond,Georgia,serif !important;font-size:17px;line-height:1.5;\n  padding:clamp(18px,3vw,40px) clamp(12px,3vw,40px);box-sizing:border-box;width:100%;max-width:1400px;margin:0 auto;border-radius:6px;overflow-x:clip}\n.cds-wrap *,.cds-wrap *::before,.cds-wrap *::after{box-sizing:border-box;min-width:0}\n.cds-wrap h2,.cds-wrap h3,.cds-wrap h4,.cds-wrap legend,.cds-wrap summary{font-family:'Cinzel','Trajan Pro',Georgia,serif !important;color:var(--cds-ink) !important;letter-spacing:0;text-transform:none}\n.cds-wrap p,.cds-wrap li,.cds-wrap label,.cds-wrap td,.cds-wrap th,.cds-wrap span,.cds-wrap input,.cds-wrap select,.cds-wrap button,.cds-wrap textarea{font-family:'EB Garamond',Garamond,Georgia,serif !important}\n.cds-head{display:flex;gap:16px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;margin:0 0 18px;padding-bottom:14px;border-bottom:1px solid var(--cds-rule)}\n.cds-title{font-size:clamp(30px,4.2vw,46px) !important;line-height:1.05 !important;margin:0 0 6px !important;font-weight:700 !important;text-wrap:balance}\n.cds-lede{margin:0 !important;max-width:62ch;color:var(--cds-soft) !important;font-size:17px}\n.cds-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:clamp(16px,2.4vw,32px);align-items:start}\n@media (max-width:1000px){.cds-grid{grid-template-columns:minmax(0,1fr)}}\n.cds-stage{background:var(--cds-card) !important;border:1px solid var(--cds-rule);border-radius:8px;padding:clamp(10px,1.6vw,18px);box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 10px 30px -18px rgba(22,48,42,.35)}\n.cds-stagebar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:10px}\n.cds-themes{display:flex;flex-wrap:wrap;gap:6px}\n.cds-theme{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 14px;border-radius:999px;border:1px solid var(--cds-rule);background:#fff !important;color:var(--cds-ink) !important;font-size:16px;cursor:pointer}\n.cds-theme[aria-pressed=true]{border-color:var(--cds-ink);background:var(--cds-ink) !important;color:#F4EFE4 !important}\n.cds-sw{width:18px;height:18px;border-radius:50%;flex:none;border:1px solid rgba(0,0,0,.25)}\n.cds-sw-astrolabe{background:conic-gradient(#A4552B 0 25%,#2F5D46 0 50%,#4E3F7A 0 75%,#0E6058 0)}\n.cds-sw-classic{background:conic-gradient(#C8322A 0 25%,#2E7D32 0 50%,#E0A800 0 75%,#1E63B5 0)}\n.cds-sw-modern{background:radial-gradient(circle,#FAFAF7 0 38%,#1C1C1E 40% 46%,#FAFAF7 48%)}\n.cds-sw-colorwheel{background:conic-gradient(#EB2E2E,#EBB32E,#8CEB2E,#2EEBB3,#2E8CEB,#B32EEB,#EB2E2E)}.cds-sw-manuscript{background:radial-gradient(circle,#F3E6C8 0 45%,#9B2C1F 47% 58%,#F3E6C8 60%)}.cds-sw-jewel{background:radial-gradient(circle,#F0C75E 0 20%,#0B3B36 22% 62%,#B9975C 64% 74%,#0B3B36 76%)}.cds-tg{margin:12px 0 6px !important;font-weight:600;font-size:15px;color:var(--cds-soft) !important}.cds-tg:first-child{margin-top:0 !important}.cds-wrap [hidden]{display:none !important}.cds-sw-print{background:repeating-linear-gradient(45deg,#000 0 2px,#fff 2px 5px)}.cds-sw-starlight{background:radial-gradient(circle at 35% 35%,#F5D68A 0 8%,transparent 9%),radial-gradient(circle at 65% 60%,#fff 0 5%,transparent 6%),#141A33}.cds-sw-pastel{background:conic-gradient(#FFE1D8 0 25%,#DFF0D6 0 50%,#EBE4FF 0 75%,#D6ECF8 0)}\n.cds-fig{position:relative;width:100%;aspect-ratio:1/1;border-radius:6px;overflow:hidden;background:#fff}\n.cds-fig svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.cds-cap{margin:10px 2px 0 !important;color:var(--cds-soft) !important;font-size:15px}\n.cds-export{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.cds-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 16px;border-radius:6px;border:1px solid var(--cds-ink);background:#fff !important;color:var(--cds-ink) !important;font-size:16px;cursor:pointer;text-decoration:none}\n.cds-btn:hover{background:var(--cds-mist) !important}\n.cds-btn-main{width:100%;background:var(--cds-tq) !important;border-color:var(--cds-tq);color:#fff !important;font-size:18px;font-weight:600;margin:6px 0 14px}\n.cds-btn-main:hover{background:#0B4F48 !important}\n.cds-btn-q{min-height:40px;font-size:15px}\n.cds-wrap button:focus-visible,.cds-wrap input:focus-visible,.cds-wrap select:focus-visible,.cds-wrap summary:focus-visible,.cds-wrap textarea:focus-visible{outline:3px solid var(--cds-am);outline-offset:2px}\n.cds-stepper{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px;padding:10px 12px;border:1px solid var(--cds-rule);border-radius:8px;background:rgba(201,225,221,.25) !important}\n.cds-step-l{font-size:15px;color:var(--cds-soft) !important;flex:1 1 160px}\n.cds-step-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.cds-step-row select{width:auto !important;min-width:130px}\n.cds-wrap input[type=color]{width:100%;min-height:44px;padding:4px;border:1px solid #BFB193;border-radius:6px;background:#fff !important}\n.cds-logo-box{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.cds-logo-prev{width:56px;height:56px;border:1px dashed var(--cds-rule);border-radius:6px;display:flex;align-items:center;justify-content:center;background:#fff !important;overflow:hidden}\n.cds-logo-prev img{max-width:100%;max-height:100%;display:block}\n.cds-logo-prev span{font-size:11px;color:var(--cds-soft) !important;text-align:center;line-height:1.2}\n.cds-file{position:relative;overflow:hidden}\n.cds-file input{position:absolute;inset:0;opacity:0;cursor:pointer;font-size:0}\n.cds-filebox{margin-top:14px;padding:12px 14px;border:1px solid var(--cds-rule);border-radius:8px;background:#fff !important}\n.cds-filebox h4{margin:0 0 8px !important;font-size:16px !important}\n.cds-btn-save{background:var(--cds-am) !important;border-color:var(--cds-am);color:#fff !important}\n.cds-btn-save:hover{background:#3d3162 !important}\n.cds-saved{list-style:none;margin:10px 0 0;padding:0}\n.cds-saved li{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 0;border-top:1px solid rgba(214,201,172,.6)}\n.cds-saved li>div{flex:1 1 200px}\n.cds-saved b{display:block;font-weight:600}\n.cds-saved span{display:block;font-size:14px;color:var(--cds-soft) !important}\n.cds-saved em{display:block;font-size:14px;font-style:italic;color:var(--cds-soft) !important}\n.cds-del{border-color:#8A2E12 !important;color:#8A2E12 !important}\n.cds-status{min-height:1.5em;margin:8px 2px 0 !important;font-size:16px}\n.cds-status.cds-warn{color:#8A2E12 !important}\n.cds-status.cds-ok{color:var(--cds-tq) !important}\n.cds-tabs{display:flex;gap:4px;margin-top:16px;border-bottom:1px solid var(--cds-rule);overflow-x:auto}\n.cds-tab{min-height:44px;padding:8px 14px;border:0;border-bottom:3px solid transparent;background:transparent !important;color:var(--cds-soft) !important;font-size:16px;cursor:pointer;flex:none}\n.cds-tab[aria-selected=true]{color:var(--cds-ink) !important;border-bottom-color:var(--cds-cu);font-weight:600}\n.cds-out{padding:12px 2px 4px}\n.cds-out h4{font-size:16px !important;margin:14px 0 6px !important;font-weight:600 !important}\n.cds-scroll{overflow-x:auto}\n.cds-table{width:100%;border-collapse:collapse;font-size:16px}\n.cds-table th{text-align:left;font-weight:600;color:var(--cds-soft) !important;border-bottom:1px solid var(--cds-rule);padding:6px 8px;font-size:15px}\n.cds-table td{border-bottom:1px solid rgba(214,201,172,.55);padding:6px 8px;vertical-align:middle}\n.cds-table .cds-num{white-space:nowrap;font-variant-numeric:tabular-nums}\n.cds-gcell{white-space:nowrap}\n.cds-gl{vertical-align:-3px}\n.cds-gl-txt{display:inline-block;min-width:20px;font-weight:700;font-size:13px}\n.cds-small{font-size:15px;color:var(--cds-soft) !important;margin:6px 0 !important}\n.cds-gridwrap{overflow-x:auto;border:1px solid var(--cds-rule);border-radius:6px;background:#fff}\n.cds-gridwrap svg{display:block;width:100%;max-width:720px;height:auto}\n.cds-bal{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px 24px}\n.cds-bar{display:grid;grid-template-columns:7.5em minmax(0,1fr) 1.6em;gap:8px;align-items:center;font-size:15px;margin:3px 0}\n.cds-bar-t{height:9px;background:rgba(214,201,172,.45);border-radius:5px;overflow:hidden}\n.cds-bar-t span{display:block;height:100%;background:var(--cds-tq);border-radius:5px}\n.cds-bar-n{text-align:right;font-variant-numeric:tabular-nums}\n.cds-list{margin:4px 0 0;padding-left:1.1em}\n.cds-list li{margin:3px 0}\n#cds-form{background:var(--cds-card) !important;border:1px solid var(--cds-rule);border-radius:8px;padding:clamp(12px,1.8vw,20px)}\n.cds-wrap fieldset{border:0;border-top:1px solid var(--cds-rule);margin:0 0 6px;padding:12px 0 6px}\n.cds-wrap fieldset:first-child{border-top:0;padding-top:0}\n.cds-wrap legend{font-size:17px !important;font-weight:600 !important;padding:0;margin-bottom:8px}\n.cds-chips{display:flex;flex-wrap:wrap;gap:6px}\n.cds-chip{min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid var(--cds-rule);background:#fff !important;color:var(--cds-ink) !important;font-size:15px;cursor:pointer}\n.cds-chip[aria-pressed=true]{background:var(--cds-am) !important;border-color:var(--cds-am);color:#fff !important}\n.cds-field{display:block;margin:0 0 10px}\n.cds-field>span{display:block;font-size:15px;color:var(--cds-soft) !important;margin-bottom:3px}\n.cds-wrap input[type=text],.cds-wrap input[type=date],.cds-wrap input[type=time],.cds-wrap input[type=number],.cds-wrap select{width:100%;min-height:44px;padding:8px 10px;font-size:16px !important;border:1px solid #BFB193;border-radius:6px;background:#fff !important;color:var(--cds-ink) !important;-webkit-appearance:none;appearance:none}\n.cds-wrap select{background-image:linear-gradient(45deg,transparent 50%,#16302A 50%),linear-gradient(135deg,#16302A 50%,transparent 50%) !important;background-position:calc(100% - 18px) 55%,calc(100% - 12px) 55% !important;background-size:6px 6px !important;background-repeat:no-repeat !important;padding-right:30px}\n.cds-wrap input:disabled{opacity:.5}\n.cds-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}\n.cds-check{display:flex;align-items:center;gap:8px;min-height:40px;font-size:16px;cursor:pointer}\n.cds-check input{width:20px;height:20px;accent-color:var(--cds-tq);flex:none}\n.cds-search{display:flex;gap:6px}\n.cds-search input{flex:1}\n.cds-search .cds-btn{flex:none}\n.cds-results{list-style:none;margin:6px 0 0;padding:0;max-height:260px;overflow-y:auto}\n.cds-result{display:flex;flex-direction:column;align-items:flex-start;width:100%;min-height:44px;padding:6px 10px;margin:0 0 4px;border:1px solid var(--cds-rule);border-radius:6px;background:#fff !important;color:var(--cds-ink) !important;text-align:left;cursor:pointer;font-size:16px}\n.cds-result span{font-size:13px;color:var(--cds-soft) !important}\n.cds-result:hover{background:var(--cds-mist) !important}\n.cds-note-li{font-size:14px;color:var(--cds-soft);padding:2px 2px 6px}\n.cds-chosen{margin:8px 0;padding:8px 10px;border-radius:6px;background:rgba(201,225,221,.35) !important;font-size:15px;display:flex;flex-direction:column}\n.cds-chosen span{color:var(--cds-soft) !important;font-size:14px}\n.cds-chosen.cds-has{background:rgba(201,225,221,.8) !important}\n.cds-tz{font-size:14.5px;color:var(--cds-soft);margin:4px 0 6px;line-height:1.45}\n.cds-tz strong{color:var(--cds-ink)}\n.cds-warn-t{color:#8A2E12}\n.cds-inline{display:inline-flex;align-items:center;gap:6px;margin-left:4px}\n.cds-more{border-top:1px solid var(--cds-rule);padding:10px 0 2px}\n.cds-more summary{cursor:pointer;font-size:16px !important;font-weight:600 !important;min-height:40px;display:flex;align-items:center}\n.cds-manual{margin-top:6px;font-size:15px}\n.cds-manual summary{font-family:'EB Garamond',Garamond,Georgia,serif !important;font-weight:400 !important;font-size:15px !important;color:var(--cds-tq) !important;cursor:pointer;min-height:36px;display:flex;align-items:center}\n.cds-modal{position:fixed;inset:0;z-index:99999;background:rgba(22,48,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}\n.cds-modal[hidden]{display:none}\n.cds-modal-card{background:var(--cds-card) !important;color:var(--cds-ink) !important;border-radius:10px;max-width:720px;width:100%;max-height:92vh;overflow:auto;padding:18px}\n.cds-modal-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}\n.cds-modal-head h3{margin:0 !important;font-size:20px !important}\n.cds-modal-img{width:100%;height:auto;border:1px solid var(--cds-rule);border-radius:6px;margin-top:8px}\n.cds-code{width:100%;height:180px;font-family:'Courier New',monospace !important;font-size:12px;margin-top:8px;border:1px solid var(--cds-rule);border-radius:6px;padding:8px}\n.cds-print{display:none}\n.cds-rc .cds-row{align-items:end}\n.cds-rc-card{background:var(--cds-card) !important;border:1px solid var(--cds-rule);border-radius:8px;padding:14px;margin:12px 0}\n.cds-rc-card p{margin:6px 0 !important}\n.cds-rc-eye{display:block;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--cds-cu) !important;font-weight:600}\n.cds-rc-big{font-family:'Cinzel',Georgia,serif !important;font-size:clamp(22px,3vw,30px);color:var(--cds-ink) !important;margin:4px 0}\n.cds-rc-mid{font-family:'Cinzel',Georgia,serif !important;font-size:22px;color:var(--cds-ink) !important;margin:2px 0}\n.cds-rc-verdict{font-weight:600}\n.cds-rc-gw{margin-top:10px}\n.cds-rc-gw svg.cds-rc-graph{max-width:none;touch-action:manipulation}\n.cds-rc-cands{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}\n.cds-rc-cands .cds-rc-card{margin:0;display:flex;flex-direction:column;gap:6px}\n.cds-rc-cands .cds-btn{margin-top:auto}\n.cds-rc-why summary{cursor:pointer;font-size:15px;min-height:36px;display:flex;align-items:center;color:var(--cds-tq) !important}\n.cds-rc-why .cds-list{font-size:14.5px}\n.cds-rc-actions{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}\n#cds-rc-add{margin:4px 0 8px}\n#cds-rc-count{margin-left:6px}\n@media (max-width:700px){.cds-rc-gw svg.cds-rc-graph{min-width:680px}}\n.cds-tl .cds-row{align-items:end}\n.cds-tl-gw svg.cds-tl-gantt{max-width:none;display:block;width:100%;height:auto}\n@media (max-width:760px){.cds-tl-gw svg.cds-tl-gantt{min-width:760px}}\n.cds-tl-key{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:14px;color:var(--cds-soft) !important;margin:6px 0 10px !important}\n.cds-tl-key span{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:2px;vertical-align:-2px}\n.cds-tl-month{font-family:'Cinzel',Georgia,serif !important;font-size:16px !important;margin:16px 0 4px !important;color:var(--cds-ink) !important;border-bottom:1px solid var(--cds-rule);padding-bottom:3px}\n.cds-tl-list{list-style:none;margin:0;padding:0}\n.cds-tl-list li{display:flex;gap:10px;align-items:baseline;padding:4px 0 4px 10px;border-left:4px solid var(--cds-rule);margin:3px 0;font-size:16px}\n.cds-tl-list li.cds-tl-conj{border-left-color:#4E3F7A}\n.cds-tl-list li.cds-tl-hard{border-left-color:#A4552B}\n.cds-tl-list li.cds-tl-soft{border-left-color:#0E6058}\n.cds-tl-date{flex:none;min-width:4.5em;min-height:36px;padding:2px 8px;border:1px solid var(--cds-rule);border-radius:6px;background:#fff !important;color:var(--cds-tq) !important;font-size:15px;cursor:pointer;text-align:left}\n.cds-tl-date:hover{background:var(--cds-mist) !important}\n.cds-dg-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:12px 0}\n.cds-dg-cards .cds-rc-card{margin:0}\n.cds-dg-table td,.cds-dg-table th{white-space:nowrap}\n@media print{\n  html.cds-printing body *{visibility:hidden !important}\n  html.cds-printing .cds-print,html.cds-printing .cds-print *{visibility:visible !important}\n  html.cds-printing .cds-print{display:block !important;position:absolute;left:0;top:0;width:100%;background:#fff;color:#000;font-family:'EB Garamond',Georgia,serif}\n  .cds-pr-head{display:flex;align-items:center;gap:14px;border-bottom:3px solid;padding-bottom:8px;margin-bottom:10px}\n  .cds-pr-head img{height:56px;width:auto}\n  .cds-pr-head b{display:block;font-family:'Cinzel',Georgia,serif;font-size:14pt}\n  .cds-pr-head span{font-size:11pt;color:#444}\n  .cds-pr-wheel svg{width:100%;height:auto;display:block;page-break-after:always}\n  .cds-pr-tables h4{font-family:'Cinzel',Georgia,serif;margin:10px 0 4px}\n  .cds-pr-tables table{width:100%;border-collapse:collapse;font-size:12pt}\n  .cds-pr-tables td,.cds-pr-tables th{border-bottom:1px solid #bbb;padding:3px 6px;text-align:left}\n  .cds-pr-grid svg{width:100%;max-width:7in;height:auto;margin-top:12px}\n}\n@media (max-width:600px){.cds-row{grid-template-columns:minmax(0,1fr)}.cds-theme{padding:6px 11px;font-size:15px}.cds-table{font-size:15px}}\n@media (prefers-reduced-motion:reduce){.cds-wrap *{transition:none !important;animation:none !important}}\n", FONTS = "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=EB+Garamond:wght@400;500;600;700&family=Jost:wght@400;600;700&display=swap", AE = "https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js";
  function ensureHead() {
    var d = root.document;
    if (!d.getElementById('cds-style')) {
      var st = d.createElement('style'); st.id = 'cds-style'; st.textContent = CSS; (d.head || d.documentElement).appendChild(st);
      var lk = d.createElement('link'); lk.rel = 'stylesheet'; lk.href = FONTS; (d.head || d.documentElement).appendChild(lk);
    }
    if (!root.Astronomy && !d.getElementById('cds-ae')) {
      var s = d.createElement('script'); s.id = 'cds-ae'; s.src = AE; s.async = true; (d.head || d.documentElement).appendChild(s);
    }
  }
  function mount(el, opts) {
    if (!el) { return; }
    ensureHead();
    el.innerHTML = MARKUP;
    if (root.CDS_STUDIO) { root.CDS_STUDIO.configure(opts || {}); }
    var tries = 0;
    (function go() { if (root.CDS_STUDIO && root.CDS_STUDIO.start() !== false) { return; } if (++tries < 300) { setTimeout(go, 100); } })();
  }
  root.CDS_MOUNT = mount;
  function auto() { var el = root.document.getElementById('cds-mount'); if (el && !el.getAttribute('data-host') && !el.firstChild) { mount(el, {}); } }
  if (root.document.readyState === 'loading') { root.document.addEventListener('DOMContentLoaded', auto); } else { auto(); }
  root.addEventListener('mercury:load', auto);
})(window);
